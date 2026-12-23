"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Eye, EyeOff, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/i18n/context";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { CursorSwarmAudio } from "./cursorSwarmAudio";
import { SWARM_AGENTS, SWARM_COPY, type SwarmAgent, type SwarmTier } from "./cursorSwarmData";
import "./cursorSwarm.css";

type QualityLevel = "high" | "medium" | "low";

interface TrackedTarget {
  docLeft: number;
  docTop: number;
  width: number;
  height: number;
  el: HTMLElement;
}

interface AgentState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  opacity: number;
  scale: number;
  ringProgress: number;
  mode: "flying" | "clicking" | "roaming" | "retreating";
  clickTimer: number;
  roamWait: number;
  targetIdx: number | null;
  offsetX: number;
  offsetY: number;
  labelWidth: number;
}

function detectTier(width: number): SwarmTier {
  if (width >= 1024) return "desktop";
  if (width >= 640) return "tablet";
  return "mobile";
}

function detectInitialQuality(): QualityLevel {
  if (typeof navigator === "undefined") return "high";
  const cores = navigator.hardwareConcurrency || 8;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 8;
  if (cores <= 2 || mem <= 2) return "low";
  if (cores <= 4 || mem <= 4) return "medium";
  return "high";
}

function filterAgents(tier: SwarmTier): readonly SwarmAgent[] {
  if (tier === "desktop") return SWARM_AGENTS;
  if (tier === "tablet") {
    return SWARM_AGENTS.filter((a) => a.minTier === "mobile" || a.minTier === "tablet").slice(0, 10);
  }
  return SWARM_AGENTS.filter((a) => a.minTier === "mobile").slice(0, 5);
}

function capTier(tier: SwarmTier, quality: QualityLevel): SwarmTier {
  if (quality === "low") return "mobile";
  if (quality === "medium" && tier === "desktop") return "tablet";
  return tier;
}

/**
 * Collects real visible portfolio words, headings, icons, buttons, badges, and cards.
 * Never hides or mutates any target element's opacity/layout.
 */
function collectRealTargets(): TrackedTarget[] {
  const seen = new Set<HTMLElement>();
  const list: TrackedTarget[] = [];
  const sy = window.scrollY;
  const sx = window.scrollX;

  const add = (el: HTMLElement | null) => {
    if (!el || seen.has(el)) return;
    const r = el.getBoundingClientRect();
    if (r.width < 16 || r.height < 16) return;
    seen.add(el);
    list.push({
      el,
      docLeft: r.left + sx,
      docTop: r.top + sy,
      width: r.width,
      height: r.height
    });
  };

  document
    .querySelectorAll<HTMLElement>(
      "main h1, main h2, main h3, main a, main button, main svg, main .surface-card, main .terminal-window, footer a"
    )
    .forEach((el) => add(el));

  return list;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/**
 * Fast, zero-lag, single-canvas Multi-Cursor Swarm overlay.
 * - Never hides content (zero flicker, zero blank sections).
 * - Zips briskly across real words, icons, buttons, and cards across the entire portfolio.
 * - Retreats politely to outer edges while user moves mouse to read; resumes on scroll/idle.
 */
export function CursorSwarm() {
  const pathname = usePathname();
  const { locale } = useTranslation();
  const copy = SWARM_COPY[locale] || SWARM_COPY.en;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<CursorSwarmAudio | null>(null);
  const qualityRef = useRef<QualityLevel>("high");
  const replayRef = useRef<(() => void) | null>(null);

  const [mountedTier, setMountedTier] = useState<SwarmTier | null>(null);
  const [quality, setQuality] = useState<QualityLevel>("high");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const activeAgents = useMemo(() => {
    if (!mountedTier || reducedMotion || !enabled) return [];
    return filterAgents(capTier(mountedTier, quality));
  }, [mountedTier, quality, reducedMotion, enabled]);

  useEffect(() => {
    qualityRef.current = quality;
  }, [quality]);

  useEffect(() => {
    audioRef.current = new CursorSwarmAudio();
    return () => {
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      const initialQ = detectInitialQuality();
      qualityRef.current = initialQ;
      setQuality(initialQ);
      setReducedMotion(mql.matches);
      setMountedTier(detectTier(window.innerWidth));
    };
    const raf = requestAnimationFrame(sync);

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setMountedTier(detectTier(window.innerWidth));
      }, 150);
    };
    const onMotion = () => setReducedMotion(mql.matches);

    window.addEventListener("resize", onResize, { passive: true });
    mql.addEventListener("change", onMotion);
    return () => {
      cancelAnimationFrame(raf);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      mql.removeEventListener("change", onMotion);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || reducedMotion || !enabled || activeAgents.length === 0) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    let targets: TrackedTarget[] = [];
    let rafId: number | null = null;
    let lastNow = 0;
    let lastDrawNow = 0;
    let warmup = 0;
    let slowSum = 0;
    let slowCount = 0;
    let ready = false;
    let isReading = false;
    let isNavScrolling = false;
    let lastMoveCheck = 0;
    let preloaderTimer: ReturnType<typeof setTimeout> | null = null;
    let readingTimer: ReturnType<typeof setTimeout> | null = null;
    let navPauseTimer: ReturnType<typeof setTimeout> | null = null;

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let dpr = 1;

    const resizeCanvas = () => {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      const maxDpr = qualityRef.current === "low" || viewW < 640 ? 1.25 : 2;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const fontFamily = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
    ctx.font = `600 9.5px ${fontFamily}`;

    const agentStates = new Map<number, AgentState>();
    for (const a of activeAgents) {
      const sx = (a.spawnX / 100) * viewW;
      const sy = (a.spawnY / 100) * viewH;
      const lw = Math.ceil(ctx.measureText(a.label).width) + 12;
      agentStates.set(a.id, {
        x: sx,
        y: sy,
        targetX: sx,
        targetY: sy,
        opacity: 0,
        scale: 1,
        ringProgress: 0,
        mode: "roaming",
        clickTimer: 0,
        roamWait: (a.id % 6) * 0.1,
        targetIdx: null,
        offsetX: 0,
        offsetY: 0,
        labelWidth: lw
      });
    }

    const refreshTargetBounds = () => {
      const sy = window.scrollY;
      const sx = window.scrollX;
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        const r = t.el.getBoundingClientRect();
        t.docLeft = r.left + sx;
        t.docTop = r.top + sy;
        t.width = r.width;
        t.height = r.height;
      }
    };

    const startLoop = () => {
      if (rafId === null && ready && !document.hidden && !isNavScrolling) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const pickNextTarget = (agent: SwarmAgent, st: AgentState): boolean => {
      if (!ready || isReading || targets.length === 0) return false;
      const sy = window.scrollY;
      const sx = window.scrollX;
      const visible: number[] = [];

      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        const vTop = t.docTop - sy;
        if (vTop + t.height > 40 && vTop < viewH - 24) {
          visible.push(i);
        }
      }
      if (visible.length === 0) return false;

      const pickIdx = visible[(agent.id * 7 + Math.floor(performance.now() / 420)) % visible.length];
      const t = targets[pickIdx];
      const ox = Math.min(t.width * 0.8, Math.max(4, t.width * (0.2 + ((agent.id * 19) % 60) / 100)));
      const oy = Math.min(t.height * 0.8, Math.max(4, t.height * (0.25 + ((agent.id * 29) % 50) / 100)));

      st.mode = "flying";
      st.targetIdx = pickIdx;
      st.offsetX = ox;
      st.offsetY = oy;
      st.targetX = Math.max(14, Math.min(viewW - 60, t.docLeft - sx + ox));
      st.targetY = Math.max(14, Math.min(viewH - 32, t.docTop - sy + oy));
      return true;
    };

    const step = (now: number) => {
      rafId = null;
      if (document.hidden || isNavScrolling) return;

      const minInterval = qualityRef.current !== "high" || viewW < 640 ? 30 : 15;
      if (now - lastDrawNow < minInterval) {
        rafId = requestAnimationFrame(step);
        return;
      }
      lastDrawNow = now;

      const rawDt = (now - lastNow) / 1000;
      const dt = Math.min(Math.max(rawDt, 0.008), 0.05);
      lastNow = now;

      const frameMs = rawDt * 1000;
      if (warmup < 6) {
        warmup += 1;
      } else if (frameMs > 4 && frameMs < 240) {
        slowSum += frameMs;
        slowCount += 1;
        if (slowCount >= 28) {
          const avg = slowSum / slowCount;
          slowSum = 0;
          slowCount = 0;
          if (avg > 28 && qualityRef.current === "high") {
            qualityRef.current = "medium";
            setQuality("medium");
          } else if (avg > 38 && qualityRef.current === "medium") {
            qualityRef.current = "low";
            setQuality("low");
          }
        }
      }

      const sy = window.scrollY;
      const sx = window.scrollX;
      const lowFx = qualityRef.current === "low" || viewW < 640;

      ctx.clearRect(0, 0, viewW, viewH);
      ctx.font = `600 9.5px ${fontFamily}`;
      ctx.textBaseline = "middle";

      for (let i = 0; i < activeAgents.length; i++) {
        const a = activeAgents[i];
        const st = agentStates.get(a.id);
        if (!st) continue;

        if (st.mode === "flying" && st.targetIdx !== null && targets[st.targetIdx]) {
          const t = targets[st.targetIdx];
          st.targetX = Math.max(14, Math.min(viewW - 58, t.docLeft - sx + st.offsetX));
          st.targetY = Math.max(14, Math.min(viewH - 32, t.docTop - sy + st.offsetY));
        }

        const dx = st.targetX - st.x;
        const dy = st.targetY - st.y;
        const dist = Math.hypot(dx, dy);

        if (st.mode === "flying") {
          // Brisk, snappy SwapCursor-style speed
          const factor = 1 - Math.exp(-(a.speed * 1.45) * dt);
          st.x += dx * factor;
          st.y += dy * factor;
          st.opacity += (0.94 - st.opacity) * Math.min(1, dt * 10);

          if (dist < 10) {
            st.x = st.targetX;
            st.y = st.targetY;
            st.mode = "clicking";
            st.clickTimer = 0;
            audioRef.current?.playSnap(a.id);
          }
        } else if (st.mode === "clicking") {
          st.clickTimer += dt;
          const p = Math.min(1, st.clickTimer / 0.28);
          st.scale = p < 0.35 ? 1 - (p / 0.35) * 0.2 : 0.8 + ((p - 0.35) / 0.65) * 0.2;
          st.ringProgress = p;

          if (p >= 1) {
            st.scale = 1;
            st.ringProgress = 0;
            st.mode = "roaming";
            st.roamWait = 0.22 + ((a.id * 13) % 8) * 0.11;
            st.targetIdx = null;
          }
        } else if (st.mode === "roaming") {
          st.x += Math.sin(now * 0.0028 + a.phase) * 0.24;
          st.y += Math.cos(now * 0.0024 + a.phase) * 0.18;
          st.opacity += (0.88 - st.opacity) * Math.min(1, dt * 6);
          st.roamWait -= dt;
          if (st.roamWait <= 0 && !pickNextTarget(a, st)) {
            st.roamWait = 0.45;
          }
        } else if (st.mode === "retreating") {
          const factor = 1 - Math.exp(-5.8 * dt);
          st.x += dx * factor;
          st.y += dy * factor;
          st.opacity += (0.24 - st.opacity) * Math.min(1, dt * 5);
        }

        if (st.opacity <= 0.02) continue;

        ctx.save();
        ctx.globalAlpha = st.opacity;
        ctx.translate(st.x, st.y);

        if (st.ringProgress > 0 && !lowFx) {
          ctx.save();
          ctx.globalAlpha = st.opacity * (1 - st.ringProgress) * 0.72;
          ctx.strokeStyle = a.color;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(2, 2, 4 + st.ringProgress * 12, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        if (st.scale !== 1) ctx.scale(st.scale, st.scale);
        ctx.beginPath();
        ctx.moveTo(1.5, 1.2);
        ctx.lineTo(13.2, 6.4);
        ctx.lineTo(7.8, 8.2);
        ctx.lineTo(6.0, 13.6);
        ctx.closePath();
        ctx.fillStyle = a.color;
        ctx.fill();
        ctx.strokeStyle = "#07090D";
        ctx.lineWidth = 1.2;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();

        const lx = 12;
        const ly = 12;
        const lh = 15;
        ctx.fillStyle = a.color;
        drawRoundedRect(ctx, lx, ly, st.labelWidth, lh, 4);
        ctx.fill();
        ctx.fillStyle = "#07090D";
        ctx.fillText(a.label, lx + 6, ly + lh / 2 + 0.5);

        ctx.restore();
      }

      rafId = requestAnimationFrame(step);
    };

    const boot = () => {
      targets = collectRealTargets();
      ready = true;
      for (const a of activeAgents) {
        const st = agentStates.get(a.id);
        if (st) pickNextTarget(a, st);
      }
      startLoop();
    };

    let waited = 0;
    const waitForPreloader = () => {
      const preloaderGone =
        document.documentElement.classList.contains("intro-seen") ||
        !document.getElementById("intro-preloader-root") ||
        waited >= 4500;
      if (preloaderGone) {
        boot();
      } else {
        waited += 80;
        preloaderTimer = setTimeout(waitForPreloader, 80);
      }
    };
    preloaderTimer = setTimeout(waitForPreloader, 80);

    const triggerRetreat = () => {
      if (!ready) return;
      isReading = true;
      for (const a of activeAgents) {
        const st = agentStates.get(a.id);
        if (!st) continue;
        st.mode = "retreating";
        st.targetIdx = null;
        st.ringProgress = 0;
        st.targetX = a.parkX < 0 ? 10 : a.parkX > 100 ? viewW - 68 : Math.max(12, Math.min(viewW - 72, (a.parkX / 100) * viewW));
        st.targetY = a.parkY < 0 ? 12 : a.parkY > 100 ? viewH - 32 : Math.max(16, Math.min(viewH - 36, (a.parkY / 100) * viewH));
      }
    };

    const resumeFromRetreat = () => {
      if (!isReading) return;
      isReading = false;
      for (const a of activeAgents) {
        const st = agentStates.get(a.id);
        if (st && st.mode === "retreating") {
          st.mode = "roaming";
          st.roamWait = (a.id % 5) * 0.06;
        }
      }
      startLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!ready || isNavScrolling) return;
      const now = performance.now();
      if (now - lastMoveCheck < 100) return;
      lastMoveCheck = now;

      const target = e.target as HTMLElement | null;
      if (target?.closest(".cs-dock")) return;

      if (!isReading) triggerRetreat();
      if (readingTimer) clearTimeout(readingTimer);
      readingTimer = setTimeout(resumeFromRetreat, 1500);
    };

    const onProgrammaticScroll = () => {
      isNavScrolling = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, viewW, viewH);
      if (navPauseTimer) clearTimeout(navPauseTimer);
      navPauseTimer = setTimeout(() => {
        navPauseTimer = null;
        isNavScrolling = false;
        isReading = false;
        startLoop();
      }, 1450);
    };

    const onScroll = () => {
      if (isNavScrolling) return;
      if (readingTimer) {
        clearTimeout(readingTimer);
        readingTimer = null;
      }
      if (isReading) resumeFromRetreat();

      const docH = Math.max(1, document.documentElement.scrollHeight - viewH);
      const progress = Math.min(1, Math.max(0, window.scrollY / docH));
      audioRef.current?.playTick(progress);
    };

    const onResize = () => {
      resizeCanvas();
      refreshTargetBounds();
    };

    const onVisibility = () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && ready) {
        startLoop();
      }
    };

    replayRef.current = () => {
      smoothScrollTo(0, 650).then(() => {
        refreshTargetBounds();
        isReading = false;
        for (const a of activeAgents) {
          const st = agentStates.get(a.id);
          if (st) {
            st.x = (a.spawnX / 100) * viewW;
            st.y = (a.spawnY / 100) * viewH;
            st.opacity = 0;
            pickNextTarget(a, st);
          }
        }
        startLoop();
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("programmatic-scroll", onProgrammaticScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (preloaderTimer) clearTimeout(preloaderTimer);
      if (readingTimer) clearTimeout(readingTimer);
      if (navPauseTimer) clearTimeout(navPauseTimer);
      if (rafId !== null) cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, viewW, viewH);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("programmatic-scroll", onProgrammaticScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      replayRef.current = null;
    };
  }, [activeAgents, reducedMotion, enabled, pathname]);

  const handleToggleSound = useCallback(() => {
    const engine = audioRef.current;
    if (!engine) return;
    setSoundEnabled(engine.setEnabled(!soundEnabled));
  }, [soundEnabled]);

  const handleToggleSwarm = useCallback(() => {
    setEnabled((prev) => !prev);
  }, []);

  const handleReplay = useCallback(() => {
    if (!enabled) {
      setEnabled(true);
      return;
    }
    replayRef.current?.();
  }, [enabled]);

  if (reducedMotion) return null;

  const badgeCount =
    activeAgents.length > 0
      ? activeAgents.length
      : mountedTier === "mobile"
        ? 5
        : mountedTier === "tablet"
          ? 10
          : 20;

  return (
    <>
      {enabled && activeAgents.length > 0 && (
        <canvas ref={canvasRef} className="cs-canvas" aria-hidden="true" />
      )}

      {mountedTier && (
        <div className="cs-dock" role="region" aria-label="AI cursor assembly controls">
          <span className="inline-flex items-center gap-1.5 px-1.5 font-mono text-[10px] sm:text-[11px] text-[var(--text-primary)] tabular-nums select-none">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                enabled ? "bg-[var(--accent-primary)]" : "bg-[var(--text-muted)]"
              }`}
              aria-hidden="true"
            />
            <span>
              {badgeCount} {copy.agents}
            </span>
          </span>

          <button
            type="button"
            onClick={handleReplay}
            title={copy.replay}
            aria-label={copy.replay}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)]/80 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundEnabled}
            title={copy.soundToggle}
            aria-label={copy.soundToggle}
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              soundEnabled
                ? "border-[var(--accent-primary)]/60 bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-base)]/80 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3 h-3" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3 h-3" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleSwarm}
            aria-pressed={enabled}
            title={enabled ? copy.swarmToggleOn : copy.swarmToggleOff}
            aria-label={enabled ? copy.swarmToggleOn : copy.swarmToggleOff}
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              enabled
                ? "border-[var(--border-subtle)] bg-[var(--bg-base)]/80 text-[var(--accent-primary)] hover:border-[var(--border-hover)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-base)]/80 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {enabled ? (
              <Eye className="w-3 h-3" aria-hidden="true" />
            ) : (
              <EyeOff className="w-3 h-3" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </>
  );
}
