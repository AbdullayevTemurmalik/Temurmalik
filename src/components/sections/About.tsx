"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { journeyMilestones, journeyCopyByLocale } from "@/data/services";
import { GitHubIcon, TelegramIcon, ArrowUpRight } from "@/components/ui/Icons";
import { useTranslation } from "@/i18n/context";
import { useInView } from "@/components/ui/ScrollReveal";

const STACK_ROWS = [
  { label: "Web", value: "React, Next.js, TypeScript, Tailwind CSS" },
  { label: "Server", value: "Node.js, Express, PostgreSQL, Prisma, MongoDB, Rust" },
  { label: "Mobil", value: "Flutter, Dart, Telegram Web Apps" },
  { label: "AI", value: "Python, Gemini API, Telegram Bots, Docker" }
];

export function About() {
  const { t, locale } = useTranslation();
  const langKey: "en" | "uz" | "ru" =
    locale === "uz" ? "uz" : locale === "ru" ? "ru" : "en";
  const copy = journeyCopyByLocale[langKey];

  const { ref, inView } = useInView<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: "0px 0px -50px 0px",
    triggerOnce: true
  });

  const stackHeading =
    langKey === "uz"
      ? "Nimalar bilan ishlayman"
      : langKey === "ru"
        ? "С чем я работаю"
        : "What I work with";

  return (
    <section
      id="about"
      className="min-h-[92svh] flex items-center py-24 sm:py-32 lg:py-36 sheet-stone border-y border-[var(--border-subtle)] scroll-mt-20"
    >
      <div
        ref={ref}
        className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 space-y-12 sm:space-y-16"
      >
        {/* Oversized Editorial Headline (like Screenshot 12) */}
        <h2
          style={{
            transitionDuration: "700ms",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
          }}
          className={`text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[1.03] max-w-4xl transition-[transform,opacity] ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {copy.heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Authentic Story + Typographic Stack Matrix */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              <p className="font-mono text-xs sm:text-sm text-[var(--accent-primary)]">
                {copy.subtitle}
              </p>
              {copy.story.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <p className="pt-2 font-medium text-[var(--text-primary)] border-l-2 border-[var(--accent-primary)] pl-4">
                {copy.closing}
              </p>
            </div>

            {/* Clean Frameless Stack Matrix (like Screenshot 12 bottom-left) */}
            <div className="space-y-5 pt-2">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {stackHeading}
              </h3>

              <dl className="divide-y divide-[var(--border-subtle)]/70">
                {STACK_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-12 gap-4 py-3 text-sm sm:text-base"
                  >
                    <dt className="col-span-3 font-semibold text-[var(--text-primary)]">
                      {row.label}
                    </dt>
                    <dd className="col-span-9 text-[var(--text-secondary)]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Verified Profile Links */}
            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-medium">
              <a
                href={siteConfig.social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href={siteConfig.social.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors"
              >
                <TelegramIcon className="w-4 h-4" />
                <span>Telegram</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <Link
                href={`/${locale}#certificates`}
                className="text-[var(--text-secondary)] underline underline-offset-8 decoration-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:decoration-[var(--accent-primary)] transition-colors"
              >
                {t.nav.certificates}
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Frameless 5-Stage Developer Journey */}
          <div className="lg:col-span-6">
            <ol className="divide-y divide-[var(--border-subtle)]/80">
              {journeyMilestones.map((milestone, idx) => (
                <li
                  key={milestone.step}
                  style={{
                    transitionDuration: "650ms",
                    transitionDelay: `${idx * 70}ms`,
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
                  }}
                  className={`py-6 first:pt-0 last:pb-0 space-y-2 transition-[transform,opacity] ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                  }`}
                >
                  <p className="font-mono text-xs tracking-wider uppercase text-[var(--accent-primary)] font-semibold">
                    {milestone.step} · {milestone.tag}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                    {milestone.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {milestone.description[langKey]}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-muted)] pt-0.5">
                    {milestone.technologies.join(" · ")}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
