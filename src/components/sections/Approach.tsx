"use client";

import React, { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { useTranslation } from "@/i18n/context";
import { extraUiCopyByLocale } from "@/data/services";

type LangKey = "uz" | "en" | "ru";

const STEP_META: Array<{
  duration: Record<LangKey, string>;
  output: Record<LangKey, string>;
  items: Record<LangKey, string[]>;
}> = [
  {
    duration: { uz: "1-kun", en: "Day 1", ru: "День 1" },
    output: {
      uz: "Brief · Byudjet · Muddat",
      en: "Brief · Budget · Timeline",
      ru: "Бриф · Бюджет · Сроки"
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
    duration: { uz: "2–3-kun", en: "Days 2–3", ru: "2–3 день" },
    output: {
      uz: "Arxitektura · UI/UX",
      en: "Architecture · UI/UX",
      ru: "Архитектура · UI/UX"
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
    duration: { uz: "Asosiy bosqich", en: "Core sprint", ru: "Основной этап" },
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
    duration: { uz: "Release", en: "Launch", ru: "Релиз" },
    output: {
      uz: "QA · Tezlik · Deploy",
      en: "QA · Speed · Deploy",
      ru: "Тесты · Скорость · Деплой"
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
];

export function Approach() {
  const { locale } = useTranslation();
  const langKey: LangKey = locale === "uz" ? "uz" : locale === "ru" ? "ru" : "en";
  const extra = extraUiCopyByLocale[locale] || extraUiCopyByLocale.en;
  const steps = extra.processSteps;

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleRow = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const closingLine =
    langKey === "uz"
      ? "G‘oyangiz bormi? Birinchi suhbat — loyihangizga eng to‘g‘ri yo‘nalishni topishdan boshlanadi."
      : langKey === "ru"
        ? "Есть идея? Всё начинается с короткого разговора и чёткого плана действий."
        : "Have an idea? Every build starts with a focused conversation and a clear plan.";

  const ctaLabel =
    langKey === "uz"
      ? "Loyihani muhokama qilish"
      : langKey === "ru"
        ? "Обсудить проект"
        : "Discuss a project";

  const tapHint =
    langKey === "uz"
      ? "Tafsilotlar uchun bosqichni bosing"
      : langKey === "ru"
        ? "Нажмите на этап, чтобы увидеть детали"
        : "Click any stage for deliverables";

  return (
    <section
      id="approach"
      aria-label={extra.processHeading}
      className="py-24 sm:py-32 lg:py-40 border-t border-[var(--border-subtle)] bg-[var(--bg-base)] scroll-mt-20"
    >
      <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Monumental Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-12 sm:pb-16 lg:pb-20">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                {"//"} {extra.processLabel}
              </span>
              <span className="h-px w-8 bg-[var(--border-hover)]" />
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[0.98]">
              {extra.processHeading}
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3 lg:pb-1.5">
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-md leading-relaxed">
              {extra.processSubtitle}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {tapHint}
            </p>
          </div>
        </div>

        {/* Open Architectural Numbered Rows — Pure Typography, Zero Clutter, Zero Lag */}
        <div className="border-t border-[var(--border-subtle)]">
          {steps.map((step, idx) => {
            const meta = STEP_META[idx] || STEP_META[0];
            const isOpen = openIndex === idx;
            const panelId = `process-panel-${step.step}`;

            return (
              <div
                key={step.step}
                className={`group border-b border-[var(--border-subtle)] transition-colors duration-200 ${
                  isOpen
                    ? "bg-[var(--bg-surface)]"
                    : "hover:bg-[var(--bg-surface)]/55"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleRow(idx)}
                  className="w-full text-left py-8 sm:py-10 lg:py-12 px-2 sm:px-4 grid grid-cols-12 gap-y-4 gap-x-4 lg:gap-x-8 items-center cursor-pointer"
                >
                  {/* Giant Display Numeral */}
                  <div className="col-span-3 sm:col-span-2 lg:col-span-2">
                    <span
                      className={`block font-mono text-4xl sm:text-6xl lg:text-[78px] font-light tracking-[-0.05em] leading-none tabular-nums transition-all duration-250 ${
                        isOpen
                          ? "text-[var(--accent-primary)] translate-x-1"
                          : "text-[var(--text-muted)]/60 group-hover:text-[var(--accent-primary)] group-hover:translate-x-1"
                      }`}
                    >
                      {step.step}
                    </span>
                  </div>

                  {/* Stage Title & Summary */}
                  <div className="col-span-7 sm:col-span-8 lg:col-span-7 space-y-2">
                    <h3
                      className={`text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-[-0.03em] leading-[1.08] transition-colors duration-200 ${
                        isOpen
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base lg:text-[17px] text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                      {step.description}
                    </p>
                  </div>

                  {/* Right: Minimal Metadata & Expand Toggle */}
                  <div className="col-span-2 sm:col-span-2 lg:col-span-3 flex items-center justify-end gap-4 sm:gap-6">
                    <div className="hidden lg:block text-right space-y-1">
                      <span className="block font-mono text-xs font-semibold text-[var(--text-primary)]">
                        {meta.duration[langKey]}
                      </span>
                      <span className="block font-mono text-[11px] text-[var(--text-muted)]">
                        {meta.output[langKey]}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center shrink-0 transition-all duration-250 ${
                        isOpen
                          ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--bg-base)] rotate-45"
                          : "border-[var(--border-subtle)] text-[var(--text-primary)] group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)]"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Mobile inline duration metadata */}
                  <div className="col-span-12 flex lg:hidden items-center justify-between gap-3 pt-1 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-primary)] font-semibold">
                      {meta.duration[langKey]}
                    </span>
                    <span>{meta.output[langKey]}</span>
                  </div>
                </button>

                {/* Pure CSS Smooth Accordion Reveal (Zero JS height measurements, 60fps on any phone) */}
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-2 sm:px-4 pb-8 sm:pb-10 lg:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                      <div className="hidden lg:block lg:col-span-2" />
                      <div className="lg:col-span-10 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8 pt-4 border-t border-[var(--border-subtle)]/70">
                        {meta.items[langKey].map((point, pIdx) => (
                          <div key={point} className="space-y-2">
                            <span className="block font-mono text-[11px] font-semibold text-[var(--accent-primary)] tabular-nums">
                              {step.step}.{pIdx + 1}
                            </span>
                            <p className="text-sm sm:text-[15px] text-[var(--text-primary)] leading-relaxed">
                              {point}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet Confident Closing Action Bar */}
        <div className="pt-10 sm:pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
            {closingLine}
          </p>

          <button
            type="button"
            onClick={scrollToContact}
            className="btn-accent inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] shrink-0 cursor-pointer"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
