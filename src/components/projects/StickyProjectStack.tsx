"use client";

import React, { useEffect, useRef } from "react";

interface StickyProjectStackProps {
  children: React.ReactNode[];
  variant?: "projects" | "services" | "certificates";
}

const STACK_CONFIG = {
  projects: {
    mobileBase: 76,
    mobileStep: 12,
    tabletBase: 82,
    tabletStep: 16,
    desktopBase: 86,
    desktopStep: 18,
    scalePerLayer: 0.025,
    maxScaleDrop: 0.07,
    gapClass: "mb-8 sm:mb-12 lg:mb-16"
  },
  services: {
    mobileBase: 72,
    mobileStep: 4,
    tabletBase: 78,
    tabletStep: 8,
    desktopBase: 82,
    desktopStep: 10,
    scalePerLayer: 0.011,
    maxScaleDrop: 0.08,
    gapClass: "mb-6 sm:mb-10 lg:mb-12"
  },
  certificates: {
    mobileBase: 72,
    mobileStep: 4,
    tabletBase: 78,
    tabletStep: 5,
    desktopBase: 82,
    desktopStep: 6,
    scalePerLayer: 0.008,
    maxScaleDrop: 0.075,
    gapClass: "mb-8 sm:mb-10 lg:mb-12"
  }
} as const;

/**
 * Full-width editorial `position: sticky` sheet stack.
 * - Produces smooth layered rounded rims above each incoming sheet (like xakimdjanov.uz).
 * - Attaches a single passive scroll listener ONLY when near the viewport.
 * - Mutates GPU transform & opacity directly on DOM (zero React re-renders).
 */
export function StickyProjectStack({
  children,
  variant = "projects"
}: StickyProjectStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const innerRefs = useRef<Array<HTMLDivElement | null>>([]);

  const cfg = STACK_CONFIG[variant];
  const count = children.length;
  const isStackActive = count > 1;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isStackActive || typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const navWithHints = navigator as Navigator & {
      deviceMemory?: number;
      hardwareConcurrency?: number;
    };
    const isLowSpecDevice =
      (typeof navWithHints.deviceMemory === "number" &&
        navWithHints.deviceMemory <= 4) ||
      (typeof navWithHints.hardwareConcurrency === "number" &&
        navWithHints.hardwareConcurrency <= 4);

    const resetStyles = () => {
      for (let i = 0; i < count; i++) {
        const inner = innerRefs.current[i];
        if (!inner) continue;
        inner.style.transform = "";
        inner.style.setProperty("--stack-dim", "0");
      }
    };

    // On phones/tablets or low-memory devices, keep pure CSS position: sticky stacking
    // with zero JS scroll-frame layout reads so scrolling stays 60fps and stutter-free.
    let rafId: number | null = null;
    let isListening = false;

    const getStickyTop = (index: number) => {
      const w = window.innerWidth;
      if (w >= 1280) return cfg.desktopBase + index * cfg.desktopStep;
      if (w >= 640) return cfg.tabletBase + index * cfg.tabletStep;
      return cfg.mobileBase + index * cfg.mobileStep;
    };

    const updateDepth = () => {
      rafId = null;
      const rects: Array<{ top: number; height: number } | null> = [];
      for (let i = 0; i < count; i++) {
        const slot = slotRefs.current[i];
        rects.push(slot ? slot.getBoundingClientRect() : null);
      }

      const coverProgress: number[] = new Array(count).fill(0);
      for (let k = 1; k < count; k++) {
        const rect = rects[k];
        if (!rect) continue;
        const targetTop = getStickyTop(k);
        const range = Math.max(240, Math.min(580, rect.height));
        const raw = 1 - (rect.top - targetTop) / range;
        coverProgress[k] = Math.min(1, Math.max(0, raw));
      }

      for (let i = 0; i < count; i++) {
        const inner = innerRefs.current[i];
        if (!inner) continue;

        let depth = 0;
        for (let k = i + 1; k < count; k++) {
          depth += coverProgress[k];
        }

        const clampedDrop = Math.min(cfg.maxScaleDrop, depth * cfg.scalePerLayer);
        const scale = 1 - clampedDrop;
        const dim = Math.min(1, depth * 0.35);

        inner.style.transform =
          depth > 0.002 ? `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)` : "";
        inner.style.willChange = depth > 0.002 && depth < 1.2 ? "transform" : "";
        inner.style.setProperty("--stack-dim", dim.toFixed(4));
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateDepth);
      }
    };

    const attachListeners = () => {
      if (isListening) return;
      isListening = true;
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate, { passive: true });
      scheduleUpdate();
    };

    const detachListeners = () => {
      if (!isListening) return;
      isListening = false;
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const attachOrReset = () => {
      if (mediaQuery.matches || !desktopQuery.matches || isLowSpecDevice) {
        observer.unobserve(container);
        detachListeners();
        resetStyles();
      } else {
        observer.observe(container);
        attachListeners();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (mediaQuery.matches || !desktopQuery.matches || isLowSpecDevice) {
          detachListeners();
          return;
        }
        if (entry.isIntersecting) {
          attachListeners();
        } else {
          detachListeners();
        }
      },
      { rootMargin: "260px 0px 260px 0px" }
    );

    if (!mediaQuery.matches && desktopQuery.matches && !isLowSpecDevice) {
      observer.observe(container);
      scheduleUpdate();
    } else {
      resetStyles();
    }

    const handleMotionChange = () => {
      attachOrReset();
    };
    mediaQuery.addEventListener("change", handleMotionChange);
    desktopQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      detachListeners();
      mediaQuery.removeEventListener("change", handleMotionChange);
      desktopQuery.removeEventListener("change", handleMotionChange);
      resetStyles();
    };
  }, [count, isStackActive, cfg]);

  if (!isStackActive) {
    return <div>{children}</div>;
  }

  return (
    <div ref={containerRef} className="relative flex flex-col">
      {children.map((child, index) => {
        const isLast = index === count - 1;
        const mobileTop = cfg.mobileBase + index * cfg.mobileStep;
        const tabletTop = cfg.tabletBase + index * cfg.tabletStep;
        const desktopTop = cfg.desktopBase + index * cfg.desktopStep;

        return (
          <div
            key={index}
            ref={(el) => {
              slotRefs.current[index] = el;
            }}
            style={
              {
                "--stack-top-mobile": `${mobileTop}px`,
                "--stack-top-tablet": `${tabletTop}px`,
                "--stack-top-desktop": `${desktopTop}px`,
                zIndex: index + 1
              } as React.CSSProperties
            }
            className={`sticky sticky-stack-slot focus-within:z-20 scroll-mt-24 ${
              isLast ? "mb-0" : cfg.gapClass
            }`}
          >
            <div
              ref={(el) => {
                innerRefs.current[index] = el;
              }}
              className="relative origin-top rounded-[28px] sm:rounded-[36px]"
            >
              {child}
              <div
                aria-hidden="true"
                className="sticky-stack-veil hidden lg:block pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] z-20"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
