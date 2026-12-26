"use client";

import React from "react";
import { MessageSquare, Compass, Code2, Rocket, Check } from "lucide-react";
import { StickyProjectStack } from "@/components/projects/StickyProjectStack";
import { useTranslation } from "@/i18n/context";
import { extraUiCopyByLocale } from "@/data/services";

const PROCESS_TONES = [
  "sheet-slate",
  "sheet-mint",
  "sheet-blue",
  "sheet-sage"
] as const;

const STEP_DETAILS = [
  {
    icon: MessageSquare,
    output: {
      uz: "Brief · Muddat · Byudjet",
      en: "Brief · Scope · Timeline",
      ru: "Бриф · Сроки · Бюджет"
    },
    items: {
      uz: [
        "Biznes maqsadi va asosiy funksiyalarni aniqlaymiz",
        "Real muddat va boshlang‘ich narxni kelishib olamiz",
        "Texnik cheklovlar va integratsiyalarni belgilaymiz"
      ],
      en: [
        "Define business goals and core product features",
        "Align on realistic timeline and starting budget",
        "Identify technical constraints and integrations"
      ],
      ru: [
        "Фиксируем бизнес-цели и ключевые функции",
        "Согласуем реальные сроки и стартовый бюджет",
        "Определяем технические ограничения и интеграции"
      ]
    }
  },
  {
    icon: Compass,
    output: {
      uz: "Arxitektura · UI/UX reja",
      en: "Architecture · UI/UX Plan",
      ru: "Архитектура · UI/UX план"
    },
    items: {
      uz: [
        "Ma’lumotlar bazasi sxemasi va API kontraktlarini chizamiz",
        "Foydalanuvchi oqimi va sahifalar iyerarxiyasini tuzamiz",
        "Har bir bosqich uchun aniq reja tasdiqlanadi"
      ],
      en: [
        "Draft database schema and clear API contracts",
        "Map user flows and responsive layout hierarchy",
        "Approve a clear milestone roadmap before coding"
      ],
      ru: [
        "Проектируем схему БД и контракты API",
        "Продумываем сценарии и иерархию экранов",
        "Утверждаем чёткий план этапов до старта кода"
      ]
    }
  },
  {
    icon: Code2,
    output: {
      uz: "Frontend · Backend · API",
      en: "Frontend · Backend · API",
      ru: "Frontend · Backend · API"
    },
    items: {
      uz: [
        "Qat’iy TypeScript va toza modulli kod bazasi",
        "Tezkor moslashuvchan UI va xavfsiz server API",
        "Jarayon davomida muntazam oraliq ko‘rsatuvlar"
      ],
      en: [
        "Strict TypeScript and clean modular codebase",
        "Responsive frontend paired with secure backend APIs",
        "Regular progress previews throughout development"
      ],
      ru: [
        "Строгий TypeScript и чистая модульная архитектура",
        "Адаптивный интерфейс и безопасный backend API",
        "Регулярные демонстрации прогресса по этапам"
      ]
    }
  },
  {
    icon: Rocket,
    output: {
      uz: "Test · Optimallashtirish · Deploy",
      en: "QA · Optimization · Deploy",
      ru: "Тесты · Оптимизация · Деплой"
    },
    items: {
      uz: [
        "Mobil, planshet va desktop ekranlarda to‘liq sinov",
        "Tezlik, xavfsizlik va SEO optimallashtirish",
        "Ishga tushirish va barqaror monitoring"
      ],
      en: [
        "Full testing across mobile, tablet and desktop",
        "Performance, security and SEO optimization",
        "Production deployment and post-launch verification"
      ],
      ru: [
        "Полное тестирование на смартфонах, планшетах и ПК",
        "Оптимизация скорости, безопасности и SEO",
        "Публикация в продакшн и проверка стабильности"
      ]
    }
  }
] as const;

export function Approach() {
  const { locale } = useTranslation();
  const langKey: "uz" | "en" | "ru" =
    locale === "uz" ? "uz" : locale === "ru" ? "ru" : "en";
  const extra = extraUiCopyByLocale[locale] || extraUiCopyByLocale.en;
  const stageWord = langKey === "uz" ? "Bosqich" : langKey === "ru" ? "Этап" : "Stage";
  const totalStr = String(extra.processSteps.length).padStart(2, "0");

  return (
    <section
      id="approach"
      className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 border-t border-[var(--border-subtle)] bg-[var(--bg-base)] scroll-mt-20"
    >
      {/* Editorial Intro Header */}
      <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
              {"//"} {extra.processLabel}
            </span>
            <span className="h-px w-8 bg-[var(--border-subtle)]" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.05]">
            {extra.processHeading}
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pb-1">
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-md leading-relaxed">
            {extra.processSubtitle}
          </p>
        </div>
      </div>

      {/* Full-Width Sticky Stacking Process Sheets */}
      <div className="px-2 sm:px-3 lg:px-4">
        <StickyProjectStack variant="projects">
          {extra.processSteps.map((item, idx) => {
            const detail = STEP_DETAILS[idx] || STEP_DETAILS[0];
            const Icon = detail.icon;
            const toneClass = PROCESS_TONES[idx % PROCESS_TONES.length];

            return (
              <article
                key={item.step}
                className={`relative rounded-[28px] sm:rounded-[36px] border stack-card-surface ${toneClass} min-h-[54svh] sm:min-h-[60svh] lg:min-h-[62svh] flex items-center`}
              >
                <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left: Stage Numeral + Icon + Big Title */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--accent-primary)] tabular-nums leading-none">
                        {item.step}
                      </span>
                      <div className="space-y-1">
                        <span className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                          {stageWord} {item.step} / {totalStr}
                        </span>
                        <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
                          <Icon className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                          <span>{detail.output[langKey]}</span>
                        </span>
                      </div>
                    </div>

                    <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.05]">
                      {item.title}
                    </h3>
                  </div>

                  {/* Right: Description + Concrete Deliverables */}
                  <div className="lg:col-span-6 space-y-6">
                    <p className="text-lg sm:text-xl lg:text-2xl font-medium text-[var(--text-primary)] leading-[1.35]">
                      {item.description}
                    </p>

                    <ul className="space-y-3 pt-4 border-t border-[var(--border-subtle)]/70">
                      {detail.items[langKey].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </StickyProjectStack>
      </div>
    </section>
  );
}
