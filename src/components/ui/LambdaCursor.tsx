"use client";

import React, { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary, label';
const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const DEFAULT_OFFSET_X = 16;
const DEFAULT_OFFSET_Y = 16;

/**
 * Lightweight, GPU-composited Temurmalik `λ` cursor follower.
 * - Active only on desktop fine-pointer devices with motion enabled.
 * - Trails softly beside the pointer with the brand `λ` badge in default state.
 * - Morphs into a crisp hollow circular halo centered on the pointer over links/buttons.
 * - Fades gently over form inputs and stops rAF completely when idle (0% CPU).
 */
export function LambdaCursor() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const pointerMql = window.matchMedia("(pointer: fine) and (hover: hover)");
    const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!pointerMql.matches || motionMql.matches) return;

    const root = rootRef.current;
    if (!root) return;

    let pointerX = -100;
    let pointerY = -100;
    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;
    let isVisible = false;
    let isHovering = false;
    let isOverInput = false;
    let isPressed = false;
    let rafId: number | null = null;
    let lastNow = 0;

    const syncDataset = () => {
      root.dataset.visible = isVisible && !isOverInput ? "true" : "false";
      root.dataset.hover = isHovering ? "true" : "false";
      root.dataset.pressed = isPressed ? "true" : "false";
    };

    const updateTarget = () => {
      targetX = isHovering ? pointerX : pointerX + DEFAULT_OFFSET_X;
      targetY = isHovering ? pointerY : pointerY + DEFAULT_OFFSET_Y;
    };

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastNow) / 1000, 0.001), 0.05);
      lastNow = now;

      // Frame-rate independent silky spring-like follow (60Hz / 120Hz / 144Hz)
      const factor = 1 - Math.exp(-16 * dt);
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        currentX += dx * factor;
        currentY += dy * factor;
        root.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        rafId = requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        root.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = e.clientX;
      pointerY = e.clientY;

      const target = e.target as HTMLElement | null;
      const nextInput = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      const nextHover = !nextInput && Boolean(target?.closest(INTERACTIVE_SELECTOR));

      if (!isVisible) {
        isVisible = true;
        isHovering = nextHover;
        isOverInput = nextInput;
        updateTarget();
        currentX = targetX;
        currentY = targetY;
        root.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        syncDataset();
        return;
      }

      if (nextHover !== isHovering || nextInput !== isOverInput) {
        isHovering = nextHover;
        isOverInput = nextInput;
        syncDataset();
      }

      updateTarget();
      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      isPressed = true;
      syncDataset();
    };

    const onPointerUp = () => {
      isPressed = false;
      syncDataset();
    };

    const onMouseLeave = () => {
      isVisible = false;
      isPressed = false;
      syncDataset();
    };

    const onMotionOrPointerChange = () => {
      if (!pointerMql.matches || motionMql.matches) {
        isVisible = false;
        syncDataset();
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });
    pointerMql.addEventListener("change", onMotionOrPointerChange);
    motionMql.addEventListener("change", onMotionOrPointerChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      pointerMql.removeEventListener("change", onMotionOrPointerChange);
      motionMql.removeEventListener("change", onMotionOrPointerChange);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-visible="false"
      data-hover="false"
      data-pressed="false"
      aria-hidden="true"
      className="lambda-cursor"
    >
      <div className="lambda-cursor-inner">
        {/* Default brand λ badge */}
        <span className="lambda-cursor-badge btn-accent">λ</span>
        {/* Interactive link/button hover ring */}
        <span className="lambda-cursor-ring" />
      </div>
    </div>
  );
}
