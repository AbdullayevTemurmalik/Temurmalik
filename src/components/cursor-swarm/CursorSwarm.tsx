"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Eye, EyeOff, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/i18n/context";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { CursorSwarmAudio } from "./cursorSwarmAudio";
import { SWARM_AGENTS, SWARM_COPY, type SwarmAgent, type SwarmTier } from "./cursorSwarmData";
import {
  applyBuildProgress,
  collectBuildTargets,
  measureElementLines,
  type BuildTarget
} from "./cursorSwarmSteps";
import "./cursorSwarm.css";

type QualityLevel = "high" | "medium" | "low";

interface AgentRunner {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  opacity: number;
  scale: number;
  ringProgress: number;
  caretX: number;
  caretY: number;
  caretH: number;
  mode: "idle" | "approaching" | "working" | "co-working" | "clicking" | "resting";
  workTargetId: number | null;
  coOffsetX: number;
  coOffsetY: number;
  clickTimer: number;
  delayTimer: number;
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
  if (cores <= 4 && mem <= 4) return "medium";
  return "high";
}

function filterAgents(tier: SwarmTier): readonly SwarmAgent[] {
  if (tier === "desktop") return SWARM_AGENTS; // 8
  if (tier === "tablet") {
    return SWARM_AGENTS.filter((a) => a.minTier === "mobile" || a.minTier === "tablet"); // 6
  }
  return SWARM_AGENTS.filter((a) => a.minTier === "mobile"); // 4
}

function capTier(tier: SwarmTier, quality: QualityLevel): SwarmTier {
  if (quality === "low") return "mobile";
  if (quality === "medium" && tier === "desktop") return "tablet";
  return tier;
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
 * Real Live-Typing & Live-Drawing Multi-Cursor Swarm.
 * - Starts from dark canvas right as IntroPreloader lifts.
 * - 20 AI cursors (10 tablet / 5 mobile) visibly type text line-by-line and trace/draw
 *   cards, buttons, terminal, and marquee frames across the real portfolio.
 * - Single DPR-aware <canvas> (~0.25ms/frame) + zero rAF CPU when finished/idle.
 */
export function CursorSwarm() {
  const pathname = usePathname();
  const { locale } = useTranslation();
  const copy = SWARM_COPY[locale] || SWARM_COPY.en;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const audioRef = useRef<CursorSwarmAudio | null>(null);
  const qualityRef = useRef<QualityLevel>("high");
  const replayRef = useRef<(() => void) | null>(null);

  const [mountedTier, setMountedTier] = useState<SwarmTier | null>(null);
  const [quality, setQuality] = useState<QualityLevel>("high");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const tierAgents = useMemo(() => {
    if (!mountedTier || reducedMotion || !enabled) return [];
    return filterAgents(mountedTier);
  }, [mountedTier, reducedMotion, enabled]);

  const activeLimit = useMemo(() => {
    if (!mountedTier) return 8;
    return filterAgents(capTier(mountedTier, quality)).length;
  }, [mountedTier, quality]);

  const activeLimitRef = useRef(activeLimit);
  useEffect(() => {
    activeLimitRef.current = activeLimit;
  }, [activeLimit]);

  useEffect(() => {
    qualityRef.current = quality;
  }, [quality]);

  useEffect(() => {
    const engine = new CursorSwarmAudio();
    audioRef.current = engine;
    const unlock = () => engine.unlockFromGesture();
    document.addEventListener("pointerdown", unlock, { capture: true, passive: true });
    document.addEventListener("click", unlock, { capture: true, passive: true });
    document.addEventListener("keydown", unlock, { capture: true, passive: true });
    document.addEventListener("touchstart", unlock, { capture: true, passive: true });
    return () => {
      document.removeEventListener("pointerdown", unlock, { capture: true });
      document.removeEventListener("click", unlock, { capture: true });
      document.removeEventListener("keydown", unlock, { capture: true });
      document.removeEventListener("touchstart", unlock, { capture: true });
      engine.dispose();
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
    if (typeof window === "undefined" || reducedMotion || !enabled || tierAgents.length === 0) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    let targets: BuildTarget[] = [];
    let armed = false;
    let ready = false;
    let isNavScrolling = false;
    let completionPlayed = false;
    let isAutoTour = false;
    let tourPhase: "none" | "building" | "hold" | "gliding" | "done_hold" | "returning" = "none";
    let tourStops: number[] = [];
    let tourStopIdx = 0;
    let tourPhaseElapsed = 0;
    let tourFromY = 0;
    let tourToY = 0;
    let tourGlideDur = 0.42;
    let tourIgnoreNextScroll = false;
    let ignoreOwnProgScroll = false;
    let rafId: number | null = null;
    let lastNow = 0;
    let lastDrawNow = 0;
    let warmup = 0;
    let slowSum = 0;
    let slowCount = 0;

    let armTimer: ReturnType<typeof setTimeout> | null = null;
    let preloaderTimer: ReturnType<typeof setTimeout> | null = null;
    let navPauseTimer: ReturnType<typeof setTimeout> | null = null;
    let scanTimer: ReturnType<typeof setTimeout> | null = null;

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

    const labelWidths = new Map<number, number>();
    const runners = new Map<number, AgentRunner>();

    for (const a of tierAgents) {
      labelWidths.set(a.id, Math.ceil(ctx.measureText(a.label).width) + 12);
      const sx = (a.spawnX / 100) * viewW;
      const sy = (a.spawnY / 100) * viewH;
      runners.set(a.id, {
        x: sx,
        y: sy,
        targetX: sx,
        targetY: sy,
        opacity: 0,
        scale: 1,
        ringProgress: 0,
        caretX: 0,
        caretY: 0,
        caretH: 0,
        mode: "idle",
        workTargetId: null,
        coOffsetX: 0,
        coOffsetY: 0,
        clickTimer: 0,
        delayTimer: 0
      });
    }

    const updateProgressReadout = () => {
      if (!pctRef.current || targets.length === 0) return;
      let builtCount = 0;
      for (let i = 0; i < targets.length; i++) {
        if (targets[i].status === "built") builtCount += 1;
      }
      const pct = Math.round((builtCount / targets.length) * 100);
      pctRef.current.textContent = `${pct}%`;

      if (pct >= 96 && !completionPlayed && targets.length >= 6) {
        completionPlayed = true;
        audioRef.current?.playComplete();
      }
    };

    const finishTarget = (t: BuildTarget) => {
      t.status = "built";
      t.progress = 1;
      t.assignedAgentId = null;
      t.el.removeAttribute("data-cs-stage");
      t.el.style.clipPath = "";
      t.el.style.opacity = "";
      if (t.el.classList.contains("opacity-0")) {
        t.el.style.opacity = "1";
        t.el.style.transform = "translate3d(0, 0, 0) scale(1)";
      }
    };

    const finishAllTargets = () => {
      for (let i = 0; i < targets.length; i++) {
        finishTarget(targets[i]);
      }
      updateProgressReadout();
    };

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

    const armTargetsOnce = () => {
      if (armed) return;
      armed = true;
      targets = collectBuildTargets();
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        t.el.setAttribute("data-cs-stage", "unbuilt");
      }
      updateProgressReadout();
    };

    const startLoop = () => {
      if (rafId === null && ready && !document.hidden && !isNavScrolling) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const cancelAutoTour = () => {
      if (!isAutoTour) return;
      isAutoTour = false;
      tourPhase = "none";
      tourPhaseElapsed = 0;
      finishAllTargets();
      for (const r of runners.values()) {
        if (r.mode === "approaching" || r.mode === "working" || r.mode === "co-working") {
          r.mode = "clicking";
          r.clickTimer = 0;
          r.workTargetId = null;
          r.caretH = 0;
        }
      }
      // Keep ScrollProvider synced cleanly to current scrollY
      ignoreOwnProgScroll = true;
      window.dispatchEvent(
        new CustomEvent("programmatic-scroll", { detail: { targetY: window.scrollY } })
      );
    };

    const computeTourStops = (): number[] => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewH);
      if (maxScroll <= 360) return [0];

      const rawStops: number[] = [0];
      const sections = document.querySelectorAll<HTMLElement>("main section, footer");
      sections.forEach((sec) => {
        const top = Math.max(0, Math.min(maxScroll, Math.round(sec.getBoundingClientRect().top + window.scrollY - 68)));
        const last = rawStops[rawStops.length - 1];
        // Skip redundant stop if section fits comfortably in the current viewport already
        if (top - last >= Math.round(viewH * 0.58)) {
          rawStops.push(top);
        }
      });

      const last = rawStops[rawStops.length - 1];
      if (maxScroll - last >= 180) {
        rawStops.push(maxScroll);
      } else {
        rawStops[rawStops.length - 1] = maxScroll;
      }
      return rawStops;
    };

    const beginAutoTour = () => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewH);
      if (maxScroll > 360 && window.scrollY < 160) {
        tourStops = computeTourStops();
        tourStopIdx = 0;
        tourPhaseElapsed = 0;
        isAutoTour = true;
        tourPhase = "building";
      } else {
        isAutoTour = false;
        tourPhase = "none";
      }
    };

    const assignVisibleWork = (isOpeningBurst = false) => {
      if (!ready || isNavScrolling || targets.length === 0) return;
      const sy = window.scrollY;
      const sx = window.scrollX;

      const queue: BuildTarget[] = [];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        if (t.status === "built") continue;

        // Live rect check prevents stale cached docTop after ScrollReveal/images or sticky/bottom jumps
        const rect = t.el.getBoundingClientRect();
        t.docLeft = rect.left + sx;
        t.docTop = rect.top + sy;
        t.width = rect.width;
        t.height = rect.height;

        const isOffHorizontally = rect.right < 0 || rect.left > viewW;
        const isScrolledPastAbove = rect.bottom < -20;

        if (isOffHorizontally || isScrolledPastAbove) {
          const aid = t.assignedAgentId;
          finishTarget(t);
          if (aid !== null) {
            const runner = runners.get(aid);
            if (runner) {
              runner.mode = "idle";
              runner.workTargetId = null;
              runner.caretH = 0;
            }
          }
          continue;
        }

        if (
          t.status === "unbuilt" &&
          t.assignedAgentId === null &&
          rect.bottom > 10 &&
          rect.top < viewH - 28
        ) {
          queue.push(t);
        }
      }

      if (queue.length === 0) {
        updateProgressReadout();
        return;
      }

      // Build top-to-bottom naturally
      queue.sort((a, b) => a.docTop - b.docTop);

      const visibleAgents = tierAgents.slice(0, activeLimitRef.current);
      const freeAgents = visibleAgents.filter((a) => {
        const r = runners.get(a.id);
        return r && (r.mode === "idle" || r.mode === "resting");
      });
      if (freeAgents.length === 0) return;

      const usedIds = new Set<number>();
      const pickSpecialist = (kind: BuildTarget["kind"]): SwarmAgent | null => {
        const wantedRole = kind === "type" ? "text" : kind === "media" ? "media" : "layout";
        const exact = freeAgents.find((a) => !usedIds.has(a.id) && a.role === wantedRole);
        if (exact) return exact;
        return freeAgents.find((a) => !usedIds.has(a.id)) || null;
      };

      const assignedTargets: BuildTarget[] = [];
      for (let i = 0; i < queue.length; i++) {
        const t = queue[i];
        const agent = pickSpecialist(t.kind);
        if (!agent) break;
        usedIds.add(agent.id);
        assignedTargets.push(t);
        const runner = runners.get(agent.id);
        if (!runner) continue;

        const r = t.el.getBoundingClientRect();
        t.docLeft = r.left + sx;
        t.docTop = r.top + sy;
        t.width = r.width;
        t.height = r.height;
        if (t.kind === "type") {
          t.lines = measureElementLines(t.el, r.left, r.top);
        }
        t.assignedAgentId = agent.id;
        t.color = agent.color;
        runner.workTargetId = t.id;
        runner.mode = "approaching";
        runner.delayTimer = isOpeningBurst ? agent.delayMs * 0.00035 : i * 0.02;

        const startPos = applyBuildProgress(t, sx, sy);
        runner.targetX = Math.max(8, Math.min(viewW - 40, startPos.tipX));
        runner.targetY = Math.max(8, Math.min(viewH - 24, startPos.tipY));

        if (runner.opacity < 0.05) {
          runner.x = (agent.spawnX / 100) * viewW;
          runner.y = (agent.spawnY / 100) * viewH;
        }
      }

      // Idle specialists wait calmly at the outer edges instead of randomly clicking finished text
      void assignedTargets;

      startLoop();
    };

    const step = (now: number) => {
      rafId = null;
      if (document.hidden || isNavScrolling) return;

      const minInterval = qualityRef.current !== "high" || viewW < 640 ? 28 : 14;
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
          if (avg > 38 && qualityRef.current === "high") {
            qualityRef.current = "medium";
            setQuality("medium");
          } else if (avg > 48 && qualityRef.current === "medium") {
            qualityRef.current = "low";
            setQuality("low");
          }
        }
      }

      const lowFx = qualityRef.current === "low" || viewW < 640;
      let keepAlive = false;

      // True SwapCursor-style section-by-section auto-build:
      // Stop on each section -> watch 20 cursors type & draw every visible item -> brief breath -> glide to next -> return to top
      if (isAutoTour && tourPhase !== "none") {
        tourPhaseElapsed += dt;

        if (tourPhase === "building") {
          // Keep checking for unbuilt items in the current stopped viewport
          let pendingVisible = 0;
          let activeVisible = 0;
          for (let i = 0; i < targets.length; i++) {
            const t = targets[i];
            if (t.status === "built") continue;
            const r = t.el.getBoundingClientRect();
            if (r.right > 0 && r.left < viewW && r.bottom > 10 && r.top < viewH - 20) {
              if (t.status === "unbuilt") pendingVisible += 1;
              else if (t.status === "building") activeVisible += 1;
            }
          }

          if (pendingVisible > 0) {
            assignVisibleWork(false);
          }

          // Advance once everything visible in THIS section is genuinely built (with 2.2s max cap per stop)
          const stopCapSec = 3.2;
          if ((pendingVisible === 0 && activeVisible === 0 && tourPhaseElapsed >= 1.85) || tourPhaseElapsed >= stopCapSec) {
            // Ensure all visible items on this stop are 100% crisp before moving on
            for (let i = 0; i < targets.length; i++) {
              const t = targets[i];
              if (t.status !== "built") {
                const r = t.el.getBoundingClientRect();
                if (r.right > 0 && r.left < viewW && r.bottom > 0 && r.top < viewH) {
                  finishTarget(t);
                }
              }
            }
            updateProgressReadout();
            tourPhase = tourStopIdx >= tourStops.length - 1 ? "done_hold" : "hold";
            tourPhaseElapsed = 0;
          }
        } else if (tourPhase === "hold") {
          // Brief satisfying pause to see the freshly drawn section before gliding to the next
          if (tourPhaseElapsed >= 0.42) {
            tourFromY = window.scrollY;
            tourStopIdx += 1;
            tourToY = tourStops[tourStopIdx];
            const dist = Math.abs(tourToY - tourFromY);
            tourGlideDur = Math.min(0.76, Math.max(0.52, dist / 1800));
            tourPhase = "gliding";
            tourPhaseElapsed = 0;
          }
        } else if (tourPhase === "gliding") {
          const p = Math.min(1, tourPhaseElapsed / tourGlideDur);
          const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          const nextY = Math.round(tourFromY + (tourToY - tourFromY) * ease);
          tourIgnoreNextScroll = true;
          window.scrollTo({ top: nextY, behavior: "instant" as ScrollBehavior });

          if (p >= 1) {
            tourIgnoreNextScroll = true;
            window.scrollTo({ top: tourToY, behavior: "instant" as ScrollBehavior });
            tourPhase = "building";
            tourPhaseElapsed = 0;
            assignVisibleWork(false);
          }
        } else if (tourPhase === "done_hold") {
          // Finish anything remaining off-screen so 100% is permanently built
          if (tourPhaseElapsed < 0.08) {
            finishAllTargets();
          }
          if (tourPhaseElapsed >= 0.42) {
            tourFromY = window.scrollY;
            tourToY = 0;
            tourGlideDur = 0.78;
            tourPhase = "returning";
            tourPhaseElapsed = 0;
          }
        } else if (tourPhase === "returning") {
          const p = Math.min(1, tourPhaseElapsed / tourGlideDur);
          const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          const nextY = Math.round(tourFromY * (1 - ease));
          tourIgnoreNextScroll = true;
          window.scrollTo({ top: nextY, behavior: "instant" as ScrollBehavior });

          if (p >= 1) {
            tourIgnoreNextScroll = true;
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
            isAutoTour = false;
            tourPhase = "none";
            ignoreOwnProgScroll = true;
            window.dispatchEvent(
              new CustomEvent("programmatic-scroll", { detail: { targetY: 0 } })
            );
            for (const r of runners.values()) {
              r.mode = "resting";
              r.workTargetId = null;
              r.caretH = 0;
            }
          }
        }
                keepAlive = true;
      }

      const sy = window.scrollY;
      const sx = window.scrollX;

      ctx.clearRect(0, 0, viewW, viewH);
      ctx.font = `600 9.5px ${fontFamily}`;
      ctx.textBaseline = "middle";

      // 1. Draw glowing live wireframe trace on canvas for active "draw" targets
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        if (t.status !== "building" || t.kind === "type") continue;

        const vx = t.docLeft - sx;
        const vy = t.docTop - sy;
        if (vy + t.height < -20 || vy > viewH + 20) continue;

        const perimeter = 2 * (t.width + t.height);
        const drawnLen = Math.min(perimeter, t.progress * perimeter * 1.15);

        ctx.save();
        ctx.strokeStyle = t.color;
        ctx.lineWidth = 1.25;
        ctx.globalAlpha = Math.max(0.15, 1 - t.progress * 0.65);
        ctx.setLineDash([drawnLen, perimeter]);
        drawRoundedRect(ctx, vx - 1, vy - 1, t.width + 2, t.height + 2, 8);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // 2. Step & render all active AI cursors
      const limit = activeLimitRef.current;
      for (let i = 0; i < tierAgents.length; i++) {
        const agent = tierAgents[i];
        if (i >= limit) continue;
        const r = runners.get(agent.id);
        if (!r) continue;

        if (r.delayTimer > 0) {
          r.delayTimer -= dt;
          keepAlive = true;
          continue;
        }

        if (r.mode === "approaching" && r.workTargetId !== null) {
          const t = targets[r.workTargetId];
          if (!t || t.status === "built") {
            r.mode = "resting";
            r.workTargetId = null;
          } else {
            const startPos = applyBuildProgress(t, sx, sy);
            r.targetX = Math.max(8, Math.min(viewW - 40, startPos.tipX));
            r.targetY = Math.max(8, Math.min(viewH - 24, startPos.tipY));

            const dx = r.targetX - r.x;
            const dy = r.targetY - r.y;
            const dist = Math.hypot(dx, dy);
            const factor = 1 - Math.exp(-(agent.speed * 1.65) * dt);
            r.x += dx * factor;
            r.y += dy * factor;
            r.opacity += (1 - r.opacity) * Math.min(1, dt * 10);

            r.caretH = 0;
            if (dist < 14) {
              r.mode = "working";
              t.status = "building";
              t.el.setAttribute("data-cs-stage", "building");
              t.progress = 0.02;
            }
            keepAlive = true;
          }
        } else if (r.mode === "working" && r.workTargetId !== null) {
          const t = targets[r.workTargetId];
          if (!t || t.status === "built") {
            r.mode = "resting";
            r.workTargetId = null;
          } else {
            const speedBoost = isAutoTour ? 0.85 : 1.0;
            t.progress = Math.min(1, t.progress + (dt * speedBoost) / t.durationSec);
            const tip = applyBuildProgress(t, sx, sy);
            r.x = Math.max(4, Math.min(viewW - 24, tip.tipX));
            r.y = Math.max(4, Math.min(viewH - 18, tip.tipY));
            r.opacity = 1;
            r.caretX = tip.tipX;
            r.caretY = tip.tipY;
            r.caretH = tip.lineHeight;

            if (t.kind === "type" && t.progress > 0.15 && t.progress < 0.85) {
              audioRef.current?.playTypeTick(agent.id);
            }

            if (t.progress >= 1) {
              finishTarget(t);
              updateProgressReadout();
              audioRef.current?.playSnap(agent.id);
              r.mode = "clicking";
              r.clickTimer = 0;
              r.workTargetId = null;
              r.caretH = 0;
            }
            keepAlive = true;
          }
        } else if (r.mode === "co-working" && r.workTargetId !== null) {
          const t = targets[r.workTargetId];
          if (!t || t.status === "built") {
            r.mode = "clicking";
            r.clickTimer = 0;
            r.workTargetId = null;
          } else {
            const tx = Math.max(8, Math.min(viewW - 40, t.docLeft - sx + r.coOffsetX + Math.sin(now * 0.009 + agent.phase) * 14));
            const ty = Math.max(8, Math.min(viewH - 24, t.docTop - sy + r.coOffsetY + Math.cos(now * 0.008 + agent.phase) * 10));
            const factor = 1 - Math.exp(-(agent.speed * 1.6) * dt);
            r.x += (tx - r.x) * factor;
            r.y += (ty - r.y) * factor;
            r.opacity += (0.95 - r.opacity) * Math.min(1, dt * 10);
            keepAlive = true;
          }
        } else if (r.mode === "clicking") {
          r.clickTimer += dt;
          const p = Math.min(1, r.clickTimer / 0.24);
          r.scale = p < 0.35 ? 1 - (p / 0.35) * 0.2 : 0.8 + ((p - 0.35) / 0.65) * 0.2;
          r.ringProgress = p;

          if (p >= 1) {
            r.scale = 1;
            r.ringProgress = 0;
            r.mode = "resting";
            assignVisibleWork(false);
          }
          keepAlive = true;
        } else if (r.mode === "resting" || r.mode === "idle") {
          // Spread neatly along top, right, left & bottom edges (staying visibly poised, never blocking middle content!)
          const parkX = Math.max(8, Math.min(viewW - 82, (agent.parkX / 100) * viewW));
          const parkY = Math.max(14, Math.min(viewH - 36, (agent.parkY / 100) * viewH));
          const factor = 1 - Math.exp(-3.4 * dt);
          const driftX = Math.sin(now * 0.0018 + agent.phase) * 5;
          const driftY = Math.cos(now * 0.0015 + agent.phase) * 4;
          r.x += (parkX + driftX - r.x) * factor;
          r.y += (parkY + driftY - r.y) * factor;
          r.opacity += (0.76 - r.opacity) * Math.min(1, dt * 4.0);
          keepAlive = true;
        }

        if (r.opacity <= 0.02) continue;

        // Draw blinking live typing caret beside cursor when typing text
        if (r.mode === "working" && r.caretH > 0) {
          ctx.save();
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = agent.color;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(r.caretX + 1, r.caretY - r.caretH * 0.42);
          ctx.lineTo(r.caretX + 1, r.caretY + r.caretH * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.globalAlpha = r.opacity;
        ctx.translate(r.x, r.y);

        if (r.ringProgress > 0 && !lowFx) {
          ctx.save();
          ctx.globalAlpha = r.opacity * (1 - r.ringProgress) * 0.72;
          ctx.strokeStyle = agent.color;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(2, 2, 4 + r.ringProgress * 12, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        if (r.scale !== 1) ctx.scale(r.scale, r.scale);
        ctx.beginPath();
        ctx.moveTo(1.5, 1.2);
        ctx.lineTo(13.2, 6.4);
        ctx.lineTo(7.8, 8.2);
        ctx.lineTo(6.0, 13.6);
        ctx.closePath();
        ctx.fillStyle = agent.color;
        ctx.fill();
        ctx.strokeStyle = "#07090D";
        ctx.lineWidth = 1.2;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();

        const lw = labelWidths.get(agent.id) || 54;
        const lx = 12;
        const ly = 12;
        const lh = 15;
        ctx.fillStyle = agent.color;
        drawRoundedRect(ctx, lx, ly, lw, lh, 4);
        ctx.fill();
        ctx.fillStyle = "#07090D";
        ctx.fillText(agent.label, lx + 6, ly + lh / 2 + 0.5);

        ctx.restore();
      }

      if (keepAlive) {
        rafId = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, viewW, viewH);
        warmup = 0;
      }
    };

    // Wait until streamed page finishes hydrating before touching DOM attributes (0 hydration mismatches!)
    const onHydrated = () => {
      if (armTimer) clearTimeout(armTimer);
      armTimer = setTimeout(armTargetsOnce, 60);
    };
    if (window.__csPageHydrated) {
      onHydrated();
    } else {
      window.addEventListener("cs-hydrated", onHydrated, { once: true });
      // Fallback for non-home routes without beacon
      armTimer = setTimeout(armTargetsOnce, 2200);
    }

    let waited = 0;
    const waitForPreloader = () => {
      const preloaderGone =
        document.documentElement.classList.contains("intro-seen") ||
        !document.getElementById("intro-preloader-root") ||
        waited >= 4500;
      if (preloaderGone) {
        armTargetsOnce();
        ready = true;
        refreshTargetBounds();
        beginAutoTour();
        assignVisibleWork(true);
      } else {
        waited += 80;
        preloaderTimer = setTimeout(waitForPreloader, 80);
      }
    };
    preloaderTimer = setTimeout(waitForPreloader, 120);

    const settleNavScroll = () => {
      if (navPauseTimer) clearTimeout(navPauseTimer);
      navPauseTimer = setTimeout(() => {
        navPauseTimer = null;
        isNavScrolling = false;
        refreshTargetBounds();
        for (const r of runners.values()) {
          r.mode = "resting";
          r.workTargetId = null;
          r.caretH = 0;
        }
        startLoop();
      }, 180);
    };

    const onProgrammaticScroll = () => {
      if (ignoreOwnProgScroll) {
        ignoreOwnProgScroll = false;
        return;
      }
      if (isAutoTour) {
        // User clicked a Header nav link during the tour — yield immediately to the user!
        isAutoTour = false;
        tourPhase = "none";
      }
      isNavScrolling = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, viewW, viewH);
      // Reveal all unbuilt sections immediately when jumping across the page so scrolling up/down is never blank
      finishAllTargets();
      for (const r of runners.values()) {
        if (r.mode === "approaching" || r.mode === "working" || r.mode === "co-working") {
          r.mode = "resting";
          r.workTargetId = null;
          r.caretH = 0;
        }
      }
      settleNavScroll();
    };

    const onScroll = () => {
      if (tourIgnoreNextScroll) {
        tourIgnoreNextScroll = false;
        return;
      }
      if (isNavScrolling) {
        settleNavScroll();
        return;
      }
      if (!ready) return;
      const docH = Math.max(1, document.documentElement.scrollHeight - viewH);
      audioRef.current?.playTick(Math.min(1, Math.max(0, window.scrollY / docH)));
      if (scanTimer) clearTimeout(scanTimer);
      scanTimer = setTimeout(() => {
        scanTimer = null;
        assignVisibleWork(false);
        setTimeout(() => {
          for (let i = 0; i < targets.length; i++) {
            const t = targets[i];
            if (t.status === "unbuilt") {
              const r = t.el.getBoundingClientRect();
              if (r.top < viewH && r.bottom > 0 && r.right > 0 && r.left < viewW) {
                finishTarget(t);
              }
            }
          }
        }, 1400);
      }, 25);
    };

    const onResize = () => {
      resizeCanvas();
      refreshTargetBounds();
      if (ready) assignVisibleWork(false);
    };

    const onVisibility = () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && ready) {
        assignVisibleWork(false);
      }
    };

    replayRef.current = () => {
      smoothScrollTo(0, 650).then(() => {
        armed = false;
        completionPlayed = false;
        for (const r of runners.values()) {
          r.mode = "idle";
          r.workTargetId = null;
          r.opacity = 0;
        }
        armTargetsOnce();
        refreshTargetBounds();
        beginAutoTour();
        assignVisibleWork(true);
      });
    };

    const onUserInterrupt = (e: Event) => {
      if (!isAutoTour) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest(".cs-dock")) return;
      if (e.type === "keydown") {
        const key = (e as KeyboardEvent).key;
        if (!["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Escape"].includes(key)) {
          return;
        }
      }
      cancelAutoTour();
    };

    window.addEventListener("wheel", onUserInterrupt, { passive: true });
    window.addEventListener("touchstart", onUserInterrupt, { passive: true });
    window.addEventListener("pointerdown", onUserInterrupt, { passive: true });
    window.addEventListener("keydown", onUserInterrupt, { passive: true });
    window.addEventListener("programmatic-scroll", onProgrammaticScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      finishAllTargets();
      if (armTimer) clearTimeout(armTimer);
      if (preloaderTimer) clearTimeout(preloaderTimer);
      if (navPauseTimer) clearTimeout(navPauseTimer);
      if (scanTimer) clearTimeout(scanTimer);
      if (rafId !== null) cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, viewW, viewH);
      window.removeEventListener("cs-hydrated", onHydrated);
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onUserInterrupt);
      window.removeEventListener("pointerdown", onUserInterrupt);
      window.removeEventListener("keydown", onUserInterrupt);
      window.removeEventListener("programmatic-scroll", onProgrammaticScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      replayRef.current = null;
    };
  }, [tierAgents, reducedMotion, enabled, pathname]);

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
    tierAgents.length > 0
      ? tierAgents.length
      : mountedTier === "mobile"
        ? 4
        : mountedTier === "tablet"
          ? 6
          : 8;

  return (
    <>
      {enabled && tierAgents.length > 0 && (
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
            {enabled && (
              <span ref={pctRef} className="hidden sm:inline text-[var(--text-muted)]">
                0%
              </span>
            )}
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
