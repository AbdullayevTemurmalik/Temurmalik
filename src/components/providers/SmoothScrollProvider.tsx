"use client";

import React from "react";

/**
 * Native hardware-composited scroll passthrough.
 * Leaves scrolling 100% on the browser's compositor thread so laptops,
 * tablets, and older phones scroll effortlessly at full refresh rate
 * with zero wheel lag, inertia drag, or main-thread jank.
 */
export function SmoothScrollProvider({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
