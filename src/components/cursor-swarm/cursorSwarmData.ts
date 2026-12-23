import type { Locale } from "@/i18n/config";

export type SwarmTier = "mobile" | "tablet" | "desktop";

export interface SwarmAgent {
  id: number;
  label: string;
  color: string;
  minTier: SwarmTier;
  /** Viewport edge origin (% of viewport width/height) */
  spawnX: number;
  spawnY: number;
  /** Resting margin coordinate (% of viewport) while idle */
  parkX: number;
  parkY: number;
  /** Spring stiffness modifier — gives each agent distinct natural speed */
  speed: number;
  /** Subtle orbit phase for organic flight paths */
  phase: number;
  /** Stagger delay in ms during burst waves */
  delayMs: number;
}

const C = {
  mint: "#78C7AD",
  mintSoft: "#5EB89B",
  blue: "#60A5FA",
  sky: "#38BDF8",
  indigo: "#818CF8",
  amber: "#E3B341",
  teal: "#2DD4BF",
  slate: "#94A3B8"
} as const;

/**
 * Exactly 20 autonomous AI cursors distributed around the viewport edges:
 * - Desktop (>= 1024px): 20 cursors
 * - Tablet  (640-1023px): 12 cursors
 * - Mobile  (< 640px): 6 cursors
 */
export const SWARM_AGENTS: readonly SwarmAgent[] = [
  { id: 0, label: "Architect", color: C.mint, minTier: "mobile", spawnX: -6, spawnY: 12, parkX: 18, parkY: 8, speed: 7.4, phase: 0.1, delayMs: 0 },
  { id: 1, label: "Header.UI", color: C.blue, minTier: "mobile", spawnX: 28, spawnY: -8, parkX: 35, parkY: 8, speed: 6.8, phase: 0.8, delayMs: 45 },
  { id: 2, label: "Hero.AI", color: C.mint, minTier: "mobile", spawnX: -8, spawnY: 38, parkX: 52, parkY: 8, speed: 7.9, phase: 1.5, delayMs: 90 },
  { id: 3, label: "Type.SYS", color: C.sky, minTier: "tablet", spawnX: 52, spawnY: -9, parkX: 68, parkY: 8, speed: 6.4, phase: 2.2, delayMs: 130 },
  { id: 4, label: "CTA.DEV", color: C.amber, minTier: "mobile", spawnX: -7, spawnY: 68, parkX: 84, parkY: 8, speed: 7.1, phase: 2.9, delayMs: 170 },
  { id: 5, label: "Term.IO", color: C.teal, minTier: "mobile", spawnX: 108, spawnY: 22, parkX: 94.5, parkY: 22, speed: 7.6, phase: 3.4, delayMs: 210 },
  { id: 6, label: "Stats.01", color: C.blue, minTier: "tablet", spawnX: 108, spawnY: 50, parkX: 94.5, parkY: 36, speed: 6.2, phase: 4.1, delayMs: 250 },
  { id: 7, label: "Marquee", color: C.indigo, minTier: "desktop", spawnX: 16, spawnY: 108, parkX: 94.5, parkY: 50, speed: 5.9, phase: 0.5, delayMs: 290 },
  { id: 8, label: "About.MD", color: C.mintSoft, minTier: "tablet", spawnX: 108, spawnY: 76, parkX: 94.5, parkY: 64, speed: 6.9, phase: 1.2, delayMs: 330 },
  { id: 9, label: "Specs.DB", color: C.amber, minTier: "desktop", spawnX: 78, spawnY: -9, parkX: 94.5, parkY: 78, speed: 6.1, phase: 1.9, delayMs: 370 },
  { id: 10, label: "Domain.01", color: C.sky, minTier: "tablet", spawnX: 38, spawnY: 109, parkX: 10, parkY: 93, speed: 6.6, phase: 2.6, delayMs: 410 },
  { id: 11, label: "Domain.02", color: C.teal, minTier: "desktop", spawnX: 64, spawnY: 109, parkX: 24, parkY: 93, speed: 5.8, phase: 3.3, delayMs: 450 },
  { id: 12, label: "Stack.UI", color: C.blue, minTier: "tablet", spawnX: 107, spawnY: 8, parkX: 40, parkY: 93, speed: 7.2, phase: 4.0, delayMs: 490 },
  { id: 13, label: "Proj.01", color: C.mint, minTier: "mobile", spawnX: 88, spawnY: 108, parkX: 56, parkY: 93, speed: 7.3, phase: 4.7, delayMs: 530 },
  { id: 14, label: "Proj.02", color: C.indigo, minTier: "tablet", spawnX: -8, spawnY: 92, parkX: 72, parkY: 93, speed: 6.3, phase: 0.9, delayMs: 570 },
  { id: 15, label: "Cert.QA", color: C.slate, minTier: "desktop", spawnX: 8, spawnY: -9, parkX: 0.5, parkY: 22, speed: 6.0, phase: 1.7, delayMs: 610 },
  { id: 16, label: "Flow.01", color: C.amber, minTier: "desktop", spawnX: 94, spawnY: -8, parkX: 0.5, parkY: 36, speed: 6.7, phase: 2.4, delayMs: 650 },
  { id: 17, label: "Motion", color: C.sky, minTier: "desktop", spawnX: -9, spawnY: 52, parkX: 0.5, parkY: 50, speed: 7.0, phase: 3.1, delayMs: 690 },
  { id: 18, label: "A11y", color: C.mintSoft, minTier: "desktop", spawnX: 109, spawnY: 64, parkX: 0.5, parkY: 64, speed: 6.5, phase: 3.8, delayMs: 730 },
  { id: 19, label: "QA.BOT", color: C.mint, minTier: "desktop", spawnX: 108, spawnY: 92, parkX: 0.5, parkY: 78, speed: 7.5, phase: 4.5, delayMs: 770 }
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
