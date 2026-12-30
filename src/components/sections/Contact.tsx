"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTranslation } from "@/i18n/context";

interface ContactCopy {
  heading: string;
  subtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  contactLabel: string;
  contactPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  sendingLabel: string;
  successMsg: string;
  selectedServiceLabel: string;
  clearService: string;
  invalidMsg: string;
  invalidPhoneMsg: string;
  networkErrorMsg: string;
}

const DEFAULT_UZ_PHONE = "+998 ";
const UZ_PHONE_REGEX = /^\+998 \d{2} \d{3} \d{2} \d{2}$/;
const MAX_MESSAGE_LENGTH = 150;

function formatUzPhone(nextValue: string): string {
  // Always keep "+998 " locked as the default prefix and strip every non-digit character
  let digits = nextValue.replace(/\D/g, "");
  if (digits.startsWith("998")) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 9);

  const parts: string[] = [];
  if (digits.length > 0) parts.push(digits.slice(0, 2));
  if (digits.length > 2) parts.push(digits.slice(2, 5));
  if (digits.length > 5) parts.push(digits.slice(5, 7));
  if (digits.length > 7) parts.push(digits.slice(7, 9));
  return parts.length > 0 ? `+998 ${parts.join(" ")}` : DEFAULT_UZ_PHONE;
}

const CONTACT_COPY: Record<"uz" | "en" | "ru", ContactCopy> = {
  uz: {
    heading: "Loyihangiz\nhaqida yozing",
    subtitle: "Odatda bir necha soat ichida javob beraman.",
    nameLabel: "Ismingiz",
    namePlaceholder: "Masalan, Sardor",
    contactLabel: "Telefon raqamingiz",
    contactPlaceholder: "+998 90 123 45 67",
    messageLabel: "Qanday loyiha kerak?",
    messagePlaceholder: "Loyihangiz maqsadi, funksiyalari yoki muddati haqida qisqacha yozing…",
    submitLabel: "Xabarni yuborish",
    sendingLabel: "Yuborilmoqda…",
    successMsg: "Rahmat! Xabaringiz Telegramga muvaffaqiyatli yuborildi. Tez orada javob beraman.",
    selectedServiceLabel: "Tanlangan xizmat:",
    clearService: "Bekor qilish",
    invalidMsg: "Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring.",
    invalidPhoneMsg: "Telefon raqamni to‘liq kiriting: +998 90 123 45 67",
    networkErrorMsg: "Xabar yuborilmadi. Qaytadan urinib ko‘ring yoki @TM_Backdev ga yozing."
  },
  en: {
    heading: "Tell me about\nyour project",
    subtitle: "I usually reply within a few hours.",
    nameLabel: "Your name",
    namePlaceholder: "Alex",
    contactLabel: "Phone number",
    contactPlaceholder: "+998 90 123 45 67",
    messageLabel: "What are you building?",
    messagePlaceholder: "Share a brief overview of your goals, scope, or timeline…",
    submitLabel: "Send message",
    sendingLabel: "Sending…",
    successMsg: "Thank you! Your message has been delivered to my Telegram. I'll reply soon.",
    selectedServiceLabel: "Selected service:",
    clearService: "Clear",
    invalidMsg: "Please complete all fields accurately.",
    invalidPhoneMsg: "Please enter a full phone number: +998 90 123 45 67",
    networkErrorMsg: "Could not send message. Please try again or reach out via @TM_Backdev."
  },
  ru: {
    heading: "Расскажите\nо проекте",
    subtitle: "Обычно отвечаю в течение нескольких часов.",
    nameLabel: "Ваше имя",
    namePlaceholder: "Алексей",
    contactLabel: "Номер телефона",
    contactPlaceholder: "+998 90 123 45 67",
    messageLabel: "Какой проект нужен?",
    messagePlaceholder: "Коротко опишите задачу, функции или желаемые сроки…",
    submitLabel: "Отправить сообщение",
    sendingLabel: "Отправка…",
    successMsg: "Спасибо! Сообщение доставлено мне в Telegram. Скоро отвечу.",
    selectedServiceLabel: "Выбранная услуга:",
    clearService: "Убрать",
    invalidMsg: "Пожалуйста, заполните все поля корректно.",
    invalidPhoneMsg: "Введите полный номер телефона: +998 90 123 45 67",
    networkErrorMsg: "Не удалось отправить. Попробуйте позже или напишите @TM_Backdev."
  }
};

export function Contact() {
  const { locale } = useTranslation();
  const langKey: "uz" | "en" | "ru" =
    locale === "uz" ? "uz" : locale === "ru" ? "ru" : "en";
  const copy = CONTACT_COPY[langKey];

  const nameInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [contact, setContact] = useState(DEFAULT_UZ_PHONE);
  const [message, setMessage] = useState("");
  const [service, setService] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  // Listen for pre-fill events triggered by Service sheets
  useEffect(() => {
    const handleServiceSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ service?: string; message?: string }>;
      if (customEvent.detail?.service) {
        setService(customEvent.detail.service);
      }
      if (customEvent.detail?.message) {
        setMessage(customEvent.detail.message.slice(0, MAX_MESSAGE_LENGTH));
      }
      setStatus("idle");
      setFeedback("");
      setTimeout(() => nameInputRef.current?.focus(), 600);
    };

    window.addEventListener("select-service-inquiry", handleServiceSelect);
    return () => window.removeEventListener("select-service-inquiry", handleServiceSelect);
  }, []);

  const phoneDigitsCount = Math.max(0, contact.replace(/\D/g, "").length - 3);

  const handleContactKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const allowedControlKeys = [
      "Backspace",
      "Delete",
      "Tab",
      "ArrowLeft",
      "ArrowRight",
      "Home",
      "End",
      "Enter"
    ];
    if (
      allowedControlKeys.includes(e.key) ||
      e.ctrlKey ||
      e.metaKey
    ) {
      // Never delete inside the locked "+998 " prefix
      if (
        e.key === "Backspace" &&
        e.currentTarget.selectionStart !== null &&
        e.currentTarget.selectionStart <= DEFAULT_UZ_PHONE.length &&
        e.currentTarget.selectionEnd !== null &&
        e.currentTarget.selectionEnd <= DEFAULT_UZ_PHONE.length
      ) {
        e.preventDefault();
      }
      return;
    }

    // Block all letters and non-digit characters immediately
    if (!/^\d$/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContact(formatUzPhone(e.target.value));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedMessage.length < 5) {
      setStatus("error");
      setFeedback(copy.invalidMsg);
      return;
    }

    if (!UZ_PHONE_REGEX.test(trimmedContact)) {
      setStatus("error");
      setFeedback(copy.invalidPhoneMsg);
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          contact: trimmedContact,
          message: trimmedMessage,
          service,
          website,
          locale: langKey
        })
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || copy.networkErrorMsg);
        return;
      }

      setStatus("success");
      setFeedback(copy.successMsg);
      setName("");
      setContact(DEFAULT_UZ_PHONE);
      setMessage("");
      setService("");
    } catch {
      setStatus("error");
      setFeedback(copy.networkErrorMsg);
    }
  };

  // Verified direct contact channels (no email/Gmail)
  const directLinks = [
    {
      label: "Telegram",
      value: siteConfig.social.telegram.label,
      href: siteConfig.social.telegram.url,
      external: true
    },
    {
      label: "Instagram",
      value: siteConfig.social.instagram.label,
      href: siteConfig.social.instagram.url,
      external: true
    },
    {
      label: "GitHub",
      value: siteConfig.social.github.handle,
      href: siteConfig.social.github.url,
      external: true
    }
  ];

  return (
    <section
      id="contact"
      className="pt-8 sm:pt-12 px-2 sm:px-3 lg:px-4 scroll-mt-20"
    >
      <div className="rounded-t-[28px] sm:rounded-t-[36px] border border-b-0 sheet-mint min-h-[82svh] flex items-center">
        <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Big Headline + All 4 Verified Direct Contacts */}
          <div className="lg:col-span-6 space-y-8 sm:space-y-10">
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[1.03] whitespace-pre-line">
                {copy.heading}
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)]">
                {copy.subtitle}
              </p>
            </div>

            <dl className="space-y-4 pt-2 max-w-md">
              {directLinks.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-12 gap-3 items-baseline text-base sm:text-lg"
                >
                  <dt className="col-span-4 font-semibold text-[var(--text-primary)]">
                    {item.label}
                  </dt>
                  <dd className="col-span-8 min-w-0">
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      translate="no"
                      className="text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors break-all"
                    >
                      {item.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Live Telegram Bot Form (like Screenshot 13) */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 space-y-5 sm:space-y-6 w-full max-w-xl"
          >
            {/* Hidden honeypot against automated bots */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {service && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--accent-primary)]/35 font-mono text-xs text-[var(--text-primary)]">
                <span className="text-[var(--text-muted)]">{copy.selectedServiceLabel}</span>
                <span className="font-semibold text-[var(--accent-primary)]">{service}</span>
                <button
                  type="button"
                  onClick={() => setService("")}
                  className="ml-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label={copy.clearService}
                >
                  ×
                </button>
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="block text-sm sm:text-base font-semibold text-[var(--text-primary)]"
              >
                {copy.nameLabel}
              </label>
              <input
                ref={nameInputRef}
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.namePlaceholder}
                className="w-full h-14 px-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-base focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-handle"
                className="block text-sm sm:text-base font-semibold text-[var(--text-primary)]"
              >
                {copy.contactLabel}
              </label>
              <input
                id="contact-handle"
                name="contact"
                type="tel"
                inputMode="numeric"
                required
                maxLength={17}
                value={contact}
                onKeyDown={handleContactKeyDown}
                onChange={handleContactChange}
                placeholder={copy.contactPlaceholder}
                autoComplete="tel"
                className="w-full h-14 px-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-base focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-colors font-mono tracking-wide"
              />
              <p
                aria-live="polite"
                className={`font-mono text-[11px] px-1 ${
                  phoneDigitsCount === 9
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                +998 XX XXX XX XX · {phoneDigitsCount}/9{phoneDigitsCount === 9 ? " ✓" : ""}
              </p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block text-sm sm:text-base font-semibold text-[var(--text-primary)]"
              >
                {copy.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                maxLength={MAX_MESSAGE_LENGTH}
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, MAX_MESSAGE_LENGTH))}
                placeholder={copy.messagePlaceholder}
                className="w-full p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-base resize-y min-h-[130px] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-colors"
              />
              <p
                aria-live="polite"
                className={`font-mono text-[11px] px-1 text-end tabular-nums ${
                  message.length >= MAX_MESSAGE_LENGTH
                    ? "text-[var(--accent-primary)] font-semibold"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {message.length} / {MAX_MESSAGE_LENGTH}
              </p>
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm border text-[var(--text-primary)] ${
                  status === "success"
                    ? "bg-emerald-500/15 border-emerald-500/40"
                    : "bg-red-500/15 border-red-500/40"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-accent w-full h-14 rounded-full font-sans text-base font-semibold hover:opacity-90 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-[opacity,transform] inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              {status === "sending" && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{status === "sending" ? copy.sendingLabel : copy.submitLabel}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
