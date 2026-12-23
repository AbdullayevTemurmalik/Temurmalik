import type { Locale } from "@/i18n/config";

export type SwarmTier = "mobile" | "tablet" | "desktop";
export type AgentRole = "text" | "media" | "layout";

export interface SwarmAgent {
  id: number;
  label: string;
  role: AgentRole;
  color: string;
  minTier: SwarmTier;
  /** Viewport edge origin (% of viewport width/height) */
  spawnX: number;
  spawnY: number;
  /** Clean resting coordinate on the 4 outer edges (2 per side, clear of content & dock) */
  parkX: number;
  parkY: number;
  /** Smooth calm spring stiffness */
  speed: number;
  phase: number;
  delayMs: number;
}

const C = {
  mint: "#78C7AD",
  blue: "#60A5FA",
  amber: "#E3B341",
  sky: "#38BDF8",
  indigo: "#818CF8",
  teal: "#2DD4BF",
  mintSoft: "#5EB89B",
  slate: "#94A3B8"
} as const;

/**
 * Exactly 8 clean, focused AI specialists:
 * - Desktop (>= 1024px): 8 cursors
 * - Tablet  (640-1023px): 6 cursors
 * - Mobile  (< 640px): 4 cursors
 *
 * Each agent has a dedicated role:
 * - Writer / Typist: types headings, titles, and text
 * - Media: places images, screenshots, and Terminal
 * - Designer / Builder / Stylist / Layout / QA: draws cards, buttons, pills, and layout
 */
export const SWARM_AGENTS: readonly SwarmAgent[] = [
  { id: 0, label: "Writer", role: "text", color: C.mint, minTier: "mobile", spawnX: -6, spawnY: 16, parkX: 28, parkY: 8.5, speed: 5.6, phase: 0.2, delayMs: 0 },
  { id: 1, label: "Designer", role: "layout", color: C.blue, minTier: "mobile", spawnX: 50, spawnY: -8, parkX: 68, parkY: 8.5, speed: 5.2, phase: 1.0, delayMs: 70 },
  { id: 2, label: "Media", role: "media", color: C.amber, minTier: "mobile", spawnX: 108, spawnY: 30, parkX: 93.5, parkY: 32, speed: 5.4, phase: 1.8, delayMs: 140 },
  { id: 3, label: "Builder", role: "layout", color: C.sky, minTier: "mobile", spawnX: 108, spawnY: 66, parkX: 93.5, parkY: 66, speed: 5.5, phase: 2.6, delayMs: 210 },
  { id: 4, label: "Typist", role: "text", color: C.teal, minTier: "tablet", spawnX: -6, spawnY: 46, parkX: 1.2, parkY: 34, speed: 5.3, phase: 3.4, delayMs: 280 },
  { id: 5, label: "Stylist", role: "layout", color: C.indigo, minTier: "tablet", spawnX: -6, spawnY: 74, parkX: 1.2, parkY: 68, speed: 5.1, phase: 4.2, delayMs: 350 },
  { id: 6, label: "Layout", role: "layout", color: C.mintSoft, minTier: "desktop", spawnX: 28, spawnY: 108, parkX: 26, parkY: 92.5, speed: 5.0, phase: 5.0, delayMs: 420 },
  { id: 7, label: "QA", role: "text", color: C.slate, minTier: "desktop", spawnX: 68, spawnY: 108, parkX: 62, parkY: 92.5, speed: 5.4, phase: 5.8, delayMs: 490 }
];

export interface SwarmCopy {
  agents: string;
  soundToggle: string;
  swarmToggleOn: string;
  swarmToggleOff: string;
  replay: string;
}

export const SWARM_COPY: Record<Locale, SwarmCopy> = {
  en: { agents: "AI", soundToggle: "Toggle swarm sound", swarmToggleOn: "Hide AI cursors", swarmToggleOff: "Show AI cursors", replay: "Replay assembly" },
  uz: { agents: "AI", soundToggle: "Ovozni yoqish/o‘chirish", swarmToggleOn: "Cursorlarni yashirish", swarmToggleOff: "Cursorlarni ko‘rsatish", replay: "Qayta yig‘ish" },
  ru: { agents: "AI", soundToggle: "Звук курсоров", swarmToggleOn: "Скрыть курсоры", swarmToggleOff: "Показать курсоры", replay: "Повторить сборку" },
  zh: { agents: "AI", soundToggle: "切换音效", swarmToggleOn: "隐藏光标", swarmToggleOff: "显示光标", replay: "重播装配" },
  es: { agents: "AI", soundToggle: "Alternar sonido", swarmToggleOn: "Ocultar cursores", swarmToggleOff: "Mostrar cursores", replay: "Repetir ensamblaje" },
  fr: { agents: "AI", soundToggle: "Activer/couper le son", swarmToggleOn: "Masquer les curseurs", swarmToggleOff: "Afficher les curseurs", replay: "Rejouer" },
  ja: { agents: "AI", soundToggle: "サウンド切替", swarmToggleOn: "カーソル非表示", swarmToggleOff: "カーソル表示", replay: "再再生" },
  de: { agents: "AI", soundToggle: "Ton umschalten", swarmToggleOn: "Cursor ausblenden", swarmToggleOff: "Cursor anzeigen", replay: "Neu abspielen" },
  it: { agents: "AI", soundToggle: "Attiva/disattiva audio", swarmToggleOn: "Nascondi cursori", swarmToggleOff: "Mostra cursori", replay: "Riproduci" },
  tr: { agents: "AI", soundToggle: "Sesi aç/kapat", swarmToggleOn: "İmleçleri gizle", swarmToggleOff: "İmleçleri göster", replay: "Tekrar oynat" },
  ar: { agents: "AI", soundToggle: "تشغيل/إيقاف الصوت", swarmToggleOn: "إخفاء المؤشرات", swarmToggleOff: "إظهار المؤشرات", replay: "إعادة التشغيل" }
};
