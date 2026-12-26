import { NextRequest, NextResponse } from "next/server";

interface RateLimitEntry {
  timestamps: number[];
  lastRequestAt: number;
  blockedUntil: number;
}

const MAX_MESSAGES_PER_WINDOW = 3;
const WINDOW_MS = 60_000; // 1 minute sliding window
const MIN_INTERVAL_MS = 1_000; // 1 request per second per user
const BLOCK_DURATION_MS = 15 * 60_000; // 15-minute block after exceeding 3 messages
const MAX_BODY_BYTES = 16_384;
const PRUNE_THRESHOLD = 500;

const rateLimitStore = new Map<string, RateLimitEntry>();

function pruneRateLimitStore(now: number) {
  if (rateLimitStore.size < PRUNE_THRESHOLD) return;
  for (const [key, entry] of rateLimitStore.entries()) {
    const expiredBlock = entry.blockedUntil <= now;
    const staleHistory = now - entry.lastRequestAt > WINDOW_MS * 2;
    if (expiredBlock && staleHistory) {
      rateLimitStore.delete(key);
    }
  }
}

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "local-client";
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getErrorCopy(locale: string) {
  if (locale === "ru") {
    return {
      invalid: "Пожалуйста, заполните все поля корректно.",
      tooFast: "Слишком частые запросы. Подождите секунду и попробуйте снова.",
      blocked: "Превышен лимит сообщений (максимум 3). Отправка временно заблокирована на 15 минут.",
      server: "Не удалось отправить сообщение. Напишите напрямую в Telegram: @TM_Backdev."
    };
  }
  if (locale === "en") {
    return {
      invalid: "Please complete all fields accurately.",
      tooFast: "Please wait a second before sending another message.",
      blocked: "Too many messages sent (limit: 3). You are temporarily blocked for 15 minutes.",
      server: "Could not deliver your message. Please message directly on Telegram: @TM_Backdev."
    };
  }
  return {
    invalid: "Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring.",
    tooFast: "Juda tez yubordingiz. 1 soniya kutib qayta urinib ko‘ring.",
    blocked: "3 tadan ko‘p xabar yuborilgani sababli yuborish 15 daqiqaga bloklandi.",
    server: "Xabar yuborishda xatolik yuz berdi. To‘g‘ridan-to‘g‘ri Telegramga yozing: @TM_Backdev."
  };
}

function checkAndRecordRateLimit(clientKey: string, now: number): {
  allowed: boolean;
  reason?: "tooFast" | "blocked";
  retryAfterSec?: number;
} {
  pruneRateLimitStore(now);

  const existing = rateLimitStore.get(clientKey);
  const entry: RateLimitEntry = existing
    ? {
        timestamps: existing.timestamps.filter((ts) => now - ts < WINDOW_MS),
        lastRequestAt: existing.lastRequestAt,
        blockedUntil: existing.blockedUntil
      }
    : { timestamps: [], lastRequestAt: 0, blockedUntil: 0 };

  if (entry.blockedUntil > now) {
    const retryAfterSec = Math.max(1, Math.ceil((entry.blockedUntil - now) / 1000));
    return { allowed: false, reason: "blocked", retryAfterSec };
  }

  // Enforce at most 1 request per second per user
  if (entry.lastRequestAt > 0 && now - entry.lastRequestAt < MIN_INTERVAL_MS) {
    const updated: RateLimitEntry = {
      ...entry,
      lastRequestAt: now,
      blockedUntil: entry.blockedUntil
    };
    rateLimitStore.set(clientKey, updated);
    return { allowed: false, reason: "tooFast", retryAfterSec: 1 };
  }

  // Block user once they attempt more than 3 messages within the sliding window
  if (entry.timestamps.length >= MAX_MESSAGES_PER_WINDOW) {
    const blockedEntry: RateLimitEntry = {
      timestamps: entry.timestamps,
      lastRequestAt: now,
      blockedUntil: now + BLOCK_DURATION_MS
    };
    rateLimitStore.set(clientKey, blockedEntry);
    return {
      allowed: false,
      reason: "blocked",
      retryAfterSec: Math.ceil(BLOCK_DURATION_MS / 1000)
    };
  }

  rateLimitStore.set(clientKey, {
    timestamps: [...entry.timestamps, now],
    lastRequestAt: now,
    blockedUntil: 0
  });

  return { allowed: true };
}

const UZ_PHONE_REGEX = /^\+998 \d{2} \d{3} \d{2} \d{2}$/;

function isValidContact(value: string): boolean {
  return UZ_PHONE_REGEX.test(value);
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Invalid content type." },
      { status: 415 }
    );
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Payload too large." },
      { status: 413 }
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON." },
      { status: 400 }
    );
  }

  const locale = typeof payload.locale === "string" ? payload.locale : "uz";
  const errors = getErrorCopy(locale);

  // Silent honeypot protection against automated bots
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clientKey = getClientKey(request);
  const now = Date.now();
  const limitResult = checkAndRecordRateLimit(clientKey, now);

  if (!limitResult.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: limitResult.reason === "blocked" ? errors.blocked : errors.tooFast
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limitResult.retryAfterSec ?? 60)
        }
      }
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const contact = typeof payload.contact === "string" ? payload.contact.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const service = typeof payload.service === "string" ? payload.service.trim().slice(0, 80) : "";

  if (
    name.length < 2 ||
    name.length > 80 ||
    !isValidContact(contact) ||
    message.length < 5 ||
    message.length > 2000
  ) {
    return NextResponse.json(
      { ok: false, error: errors.invalid },
      { status: 400 }
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID env configuration.");
    return NextResponse.json(
      { ok: false, error: errors.server },
      { status: 500 }
    );
  }

  const lines = [
    "<b>📩 Yangi loyiha so‘rovi — Portfolio</b>",
    "",
    `<b>👤 Ism:</b> ${escapeHtml(name)}`,
    `<b>📞 Aloqa:</b> ${escapeHtml(contact)}`,
    ...(service ? [`<b>🛠 Xizmat:</b> ${escapeHtml(service)}`] : []),
    "",
    `<b>📝 Xabar:</b>\n${escapeHtml(message)}`,
    "",
    `<i>🌐 Til: ${escapeHtml(locale)}</i>`
  ];

  try {
    const tgResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: lines.join("\n"),
          parse_mode: "HTML",
          disable_web_page_preview: true
        }),
        signal: AbortSignal.timeout(8_000)
      }
    );

    if (!tgResponse.ok) {
      console.error("Telegram API error status:", tgResponse.status);
      return NextResponse.json(
        { ok: false, error: errors.server },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Telegram delivery failed:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      { ok: false, error: errors.server },
      { status: 502 }
    );
  }
}
