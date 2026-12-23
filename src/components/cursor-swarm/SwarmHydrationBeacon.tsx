"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __csPageHydrated?: boolean;
  }
}

/**
 * Lightweight post-hydration signal placed inside the streamed page boundary so
 * CursorSwarm never mutates DOM attributes before React hydration completes.
 */
export function SwarmHydrationBeacon() {
  useEffect(() => {
    window.__csPageHydrated = true;
    window.dispatchEvent(new CustomEvent("cs-hydrated"));
  }, []);

  return null;
}
