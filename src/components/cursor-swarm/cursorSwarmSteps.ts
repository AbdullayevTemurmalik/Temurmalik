export type StepKind = "type" | "draw" | "media";

export interface TextLineRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface BuildTarget {
  id: number;
  el: HTMLElement;
  kind: StepKind;
  sectionGroup: string;
  isHero: boolean;
  isRtl: boolean;
  /** Document-relative bounds (updated on resize) */
  docLeft: number;
  docTop: number;
  width: number;
  height: number;
  /** Exact visual text lines (relative to element top-left) for "type" steps */
  lines: TextLineRect[];
  status: "unbuilt" | "building" | "built";
  progress: number; // 0..1
  durationSec: number;
  assignedAgentId: number | null;
  color: string;
}

/**
 * Extracts merged visual line rectangles inside a text element relative to its own box.
 * Uses Range.getClientRects() once so zero layout reads happen during animation frames.
 */
export function measureElementLines(el: HTMLElement, boxLeft: number, boxTop: number): TextLineRect[] {
  const lines: TextLineRect[] = [];
  if (typeof document === "undefined" || !document.createRange) return lines;

  try {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const rects: DOMRect[] = [];
    let node = walker.nextNode();
    while (node) {
      if (node.textContent && node.textContent.trim().length > 0) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const list = range.getClientRects();
        for (let i = 0; i < list.length; i++) {
          const r = list[i];
          if (r.width > 1 && r.height > 1) rects.push(r);
        }
      }
      node = walker.nextNode();
    }

    if (rects.length === 0) return lines;

    // Group rects sharing the same visual baseline (top ± 6px)
    rects.sort((a, b) => a.top - b.top || a.left - b.left);
    for (const r of rects) {
      const relLeft = r.left - boxLeft;
      const relTop = r.top - boxTop;
      const existing = lines.find((l) => Math.abs(l.top - relTop) <= 6);
      if (existing) {
        const minL = Math.min(existing.left, relLeft);
        const maxR = Math.max(existing.left + existing.width, relLeft + r.width);
        const minT = Math.min(existing.top, relTop);
        const maxB = Math.max(existing.top + existing.height, relTop + r.height);
        existing.left = minL;
        existing.top = minT;
        existing.width = maxR - minL;
        existing.height = maxB - minT;
      } else {
        lines.push({
          left: relLeft,
          top: relTop,
          width: r.width,
          height: r.height
        });
      }
    }
  } catch {
    return [];
  }

  return lines;
}

/**
 * Discovers real, granular elements across the entire portfolio to be typed & drawn live.
 */
export function collectBuildTargets(): BuildTarget[] {
  const seen = new Set<HTMLElement>();
  const targets: BuildTarget[] = [];
  const sy = window.scrollY;
  const sx = window.scrollX;
  const isRtl = document.documentElement.dir === "rtl";

  let nextId = 0;

  const add = (el: HTMLElement | null, kind: StepKind, sectionGroup: string, isHero: boolean) => {
    if (!el || seen.has(el)) return;
    const r = el.getBoundingClientRect();
    if (r.width < 12 || r.height < 10) return;
    seen.add(el);

    const lines = kind === "type" ? measureElementLines(el, r.left, r.top) : [];
    const totalLineWidth = lines.reduce((acc, l) => acc + l.width, 0);
    const durationSec =
      kind === "type"
        ? Math.min(1.3, Math.max(0.55, 0.45 + totalLineWidth / 950))
        : kind === "media"
          ? Math.min(1.1, Math.max(0.6, 0.52 + (r.width + r.height) / 1500))
          : Math.min(0.95, Math.max(0.5, 0.46 + (r.width + r.height) / 1450));

    targets.push({
      id: nextId++,
      el,
      kind,
      sectionGroup,
      isHero,
      isRtl,
      docLeft: r.left + sx,
      docTop: r.top + sy,
      width: r.width,
      height: r.height,
      lines,
      status: "unbuilt",
      progress: 0,
      durationSec,
      assignedAgentId: null,
      color: "#78C7AD"
    });
  };

  // Hero: left column parts + action buttons + right Terminal window
  const hero = document.querySelector("main section:first-of-type");
  if (hero) {
    const leftCol = hero.querySelector(".lg\\:col-span-7");
    if (leftCol) {
      add(leftCol.querySelector(":scope > div:first-child"), "draw", "hero", true);
      leftCol.querySelectorAll<HTMLElement>(".space-y-2\\.5 > p, .space-y-2\\.5 > h1").forEach((el) =>
        add(el, "type", "hero", true)
      );
      add(leftCol.querySelector(":scope > p"), "type", "hero", true);
      leftCol.querySelectorAll<HTMLElement>("a[href], button").forEach((el) => add(el, "draw", "hero", true));
      add(leftCol.querySelector(":scope > div:last-child > span:first-child"), "type", "hero", true);
    }
    add(hero.querySelector(".terminal-window"), "media", "hero", true);
  }

  // Marquee outer frames (preserve inner infinite scroll track!)
  document
    .querySelectorAll<HTMLElement>(".tm-marquee-track-left, .tm-marquee-track-right")
    .forEach((track) => add(track.parentElement, "draw", "marquee", false));

  // All remaining sections: headings typed + cards/items drawn
  document.querySelectorAll<HTMLElement>("main section").forEach((sec, secIdx) => {
    if (secIdx === 0) return; // Hero already added granularly
    const group = sec.id || `sec-${secIdx}`;

    // Eyebrow labels, headings, subtitles, and body paragraphs outside cards are ALL genuinely typed line-by-line!
    sec.querySelectorAll<HTMLElement>("h2, h3, p, span.uppercase").forEach((el) => {
      if (el.closest(".surface-card") || el.closest("a") || el.closest("button")) return;
      if (el.closest(".tm-marquee-track-left, .tm-marquee-track-right")) return;
      if ((el.textContent || "").trim().length === 0) return;
      add(el, "type", group, false);
    });

    sec.querySelectorAll<HTMLElement>(".surface-card").forEach((el) => {
      const hasImg = !!el.querySelector("img");
      add(el, hasImg ? "media" : "draw", group, false);
    });

    sec.querySelectorAll<HTMLElement>("a[href], button").forEach((el) => {
      if (el.closest(".surface-card")) return;
      add(el, "draw", group, false);
    });

    // Stats numeric headline blocks
    if (secIdx === 1) {
      sec.querySelectorAll<HTMLElement>(".grid > div .flex.items-baseline").forEach((el) => {
        add(el, "type", group, false);
      });
    }
  });

  // Footer
  add(document.querySelector("footer"), "draw", "footer", false);

  // Drop outer containers that enclose another tracked target, then re-index ids to match array indices
  return targets
    .filter((outer) => !targets.some((inner) => inner !== outer && outer.el.contains(inner.el)))
    .map((t, index) => ({ ...t, id: index }));
}

/**
 * Computes exact cursor tip coordinates (viewport space) & applies GPU clip-path reveal
 * so text visibly types line-by-line and cards draw around their perimeters.
 */
export function applyBuildProgress(
  t: BuildTarget,
  sx: number,
  sy: number
): { tipX: number; tipY: number; lineHeight: number } {
  const p = t.progress;
  const vx = t.docLeft - sx;
  const vy = t.docTop - sy;

  if (t.kind === "type") {
    if (t.lines.length <= 1) {
      const line = t.lines[0] || { left: 0, top: 0, width: t.width, height: t.height };
      const pct = Math.max(0, Math.min(100, (1 - p) * 100));
      t.el.style.opacity = p <= 0.01 ? "0" : "1";
      t.el.style.clipPath = t.isRtl
        ? `inset(-4px -4px -4px ${pct.toFixed(1)}%)`
        : `inset(-4px ${pct.toFixed(1)}% -4px -4px)`;

      const tipX = t.isRtl
        ? vx + line.left + line.width * (1 - p)
        : vx + line.left + line.width * p;
      const tipY = vy + line.top + line.height * 0.55;
      return { tipX, tipY, lineHeight: Math.min(72, line.height) };
    }

    // Multi-line typing: distribute progress proportionally by line width
    const totalW = t.lines.reduce((acc, l) => acc + l.width, 0) || 1;
    let targetW = p * totalW;
    let activeIdx = t.lines.length - 1;
    let lineFrac = 1;

    for (let i = 0; i < t.lines.length; i++) {
      const lw = t.lines[i].width;
      if (targetW <= lw || i === t.lines.length - 1) {
        activeIdx = i;
        lineFrac = lw > 0 ? Math.min(1, Math.max(0, targetW / lw)) : 1;
        break;
      }
      targetW -= lw;
    }

    const active = t.lines[activeIdx];
    const pad = 6;
    const rightEdge = t.width + pad;
    const cutYTop = active.top - 2;
    const cutYBot = active.top + active.height + 3;

    t.el.style.opacity = p <= 0.01 ? "0" : "1";

    if (t.isRtl) {
      const cutX = Math.max(0, active.left + active.width * (1 - lineFrac));
      const xPct = (cutX / t.width) * 100;
      const y1Pct = (cutYTop / t.height) * 100;
      const y2Pct = (cutYBot / t.height) * 100;
      t.el.style.clipPath = `polygon(0% 0%, 100% 0%, 100% ${y2Pct.toFixed(1)}%, ${xPct.toFixed(1)}% ${y2Pct.toFixed(1)}%, ${xPct.toFixed(1)}% ${y1Pct.toFixed(1)}%, 0% ${y1Pct.toFixed(1)}%)`;
      return {
        tipX: vx + cutX,
        tipY: vy + active.top + active.height * 0.55,
        lineHeight: Math.min(72, active.height)
      };
    }

    const cutX = Math.min(rightEdge, active.left + active.width * lineFrac);
    const xPct = Math.max(0, Math.min(104, (cutX / t.width) * 100));
    const y1Pct = Math.max(-4, Math.min(104, (cutYTop / t.height) * 100));
    const y2Pct = Math.max(-4, Math.min(104, (cutYBot / t.height) * 100));

    // Polygon covers 100% of completed lines above cutYTop + active line up to xPct
    t.el.style.clipPath = `polygon(-4% -4%, 104% -4%, 104% ${y1Pct.toFixed(1)}%, ${xPct.toFixed(1)}% ${y1Pct.toFixed(1)}%, ${xPct.toFixed(1)}% ${y2Pct.toFixed(1)}%, -4% ${y2Pct.toFixed(1)}%)`;

    return {
      tipX: vx + cutX,
      tipY: vy + active.top + active.height * 0.55,
      lineHeight: Math.min(72, active.height)
    };
  }

  if (t.kind === "media") {
    const eased = 1 - Math.pow(1 - p, 3);
    t.el.style.opacity = Math.min(1, eased * 1.15).toFixed(3);
    const insetX = Math.max(0, (1 - eased) * 50);
    const insetY = Math.max(0, (1 - eased) * 35);
    t.el.style.clipPath = `inset(${insetY.toFixed(1)}% ${insetX.toFixed(1)}% ${insetY.toFixed(1)}% ${insetX.toFixed(1)}% round 8px)`;
    const tipX = vx + t.width * (0.15 + eased * 0.72);
    const tipY = vy + t.height * (0.15 + eased * 0.7);
    return { tipX, tipY, lineHeight: 0 };
  }

  // "draw" step: perimeter cursor trace + smooth diagonal/top-down materialization
  const fillP = Math.max(0, Math.min(1, (p - 0.12) / 0.88));
  const eased = 1 - Math.pow(1 - fillP, 3);
  t.el.style.opacity = Math.min(1, eased * 1.15).toFixed(3);
  const rightInset = Math.max(0, (1 - eased) * 100);
  const bottomInset = Math.max(0, (1 - Math.min(1, fillP * 1.25)) * 100);
  t.el.style.clipPath = `inset(-2px ${rightInset.toFixed(1)}% ${bottomInset.toFixed(1)}% -2px)`;

  // Cursor sweeps clockwise around perimeter: top -> right -> bottom -> left
  const perim = p * 4;
  let tipX = vx;
  let tipY = vy;
  if (perim <= 1) {
    tipX = vx + t.width * perim;
    tipY = vy;
  } else if (perim <= 2) {
    tipX = vx + t.width;
    tipY = vy + t.height * (perim - 1);
  } else if (perim <= 3) {
    tipX = vx + t.width * (1 - (perim - 2));
    tipY = vy + t.height;
  } else {
    tipX = vx;
    tipY = vy + t.height * (1 - (perim - 3));
  }

  return { tipX, tipY, lineHeight: 0 };
}
