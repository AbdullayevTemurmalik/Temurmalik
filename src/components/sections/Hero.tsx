"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Terminal } from "./Terminal";
import { siteConfig } from "@/config/site";
import { useTranslation } from "@/i18n/context";
import { smoothScrollTo } from "@/lib/smoothScroll";

export function Hero() {
  const { t, locale } = useTranslation();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    e.preventDefault();
    const y = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 80);
    smoothScrollTo(y, 1200);
    window.history.pushState(null, "", `#${sectionId}`);
  };

  const isUz = locale === "uz";
  const isRu = locale === "ru";
  const discussLabel = isUz
    ? "Loyihani muhokama qilish"
    : isRu
      ? "Обсудить проект"
      : "Discuss a project";

  return (
    <section className="relative min-h-[calc(100svh-82px)] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-x-clip">
      {/* Left Spacious Editorial Column */}
      <div className="lg:col-span-7 flex flex-col justify-center px-5 sm:px-8 lg:px-14 xl:px-20 py-14 sm:py-20 lg:py-24">
        <div className="max-w-xl space-y-7 sm:space-y-9">
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[1.01]">
              {siteConfig.name}
              <br />
              Abdullayev
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-[var(--text-secondary)] leading-relaxed max-w-lg">
              {t.hero.description}
            </p>
          </div>

          {/* Primary Pill CTA + Minimal Underlined Secondary */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7 pt-1">
            <a
              href={`/${locale}#contact`}
              onClick={(e) => scrollToSection(e, "contact")}
              className="btn-accent inline-flex items-center justify-center px-7 py-4 rounded-full font-sans text-sm sm:text-base font-semibold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] shadow-sm"
            >
              {discussLabel}
            </a>

            <Link
              href={`/${locale}#projects`}
              onClick={(e) => scrollToSection(e, "projects")}
              className="font-sans text-sm sm:text-base font-medium text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors"
            >
              {t.hero.exploreBtn}
            </Link>
          </div>
        </div>
      </div>

      {/* Right Full-Height Signature Tonal Panel housing Temurmalik's live Terminal */}
      <div className="lg:col-span-5 relative sheet-mint border-t lg:border-t-0 lg:border-s border-[var(--border-subtle)] flex items-center justify-center px-5 sm:px-8 lg:px-10 py-14 sm:py-16 lg:py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none"
          aria-hidden="true"
        />
        <Container className="relative z-10 max-w-lg px-0 md:px-0 lg:px-0">
          <Terminal />
        </Container>
      </div>
    </section>
  );
}
