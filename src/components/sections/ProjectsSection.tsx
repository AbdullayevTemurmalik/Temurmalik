"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { localizedProjects } from "@/data/localizedProjects";
import { StickyProjectStack } from "@/components/projects/StickyProjectStack";
import { ArrowUpRight, GitHubIcon } from "@/components/ui/Icons";
import { useTranslation } from "@/i18n/context";

const SHEET_TONES = ["sheet-mint", "sheet-stone", "sheet-sage", "sheet-blue"] as const;

export function ProjectsSection() {
  const { t, locale } = useTranslation();

  const isUz = locale === "uz";
  const isRu = locale === "ru";
  const liveDemoLabel = isUz ? "Demoni ochish" : isRu ? "Открыть демо" : "Open live demo";
  const detailsLabel = isUz ? "Batafsil" : isRu ? "Подробнее" : "Case study";
  const totalStr = String(localizedProjects.length).padStart(2, "0");

  return (
    <section
      id="projects"
      aria-label={t.nav.projects}
      className="relative pt-4 sm:pt-6 px-2 sm:px-3 lg:px-4 scroll-mt-20"
    >
      {/* Unified Full-Width Tonal Sticky Stacking Project Sheets */}
      <StickyProjectStack variant="projects">
        {localizedProjects.map((project, index) => {
          const content = project.translations[locale] || project.translations.en;
          const toneClass = SHEET_TONES[index % SHEET_TONES.length];

          return (
            <article
              key={project.id}
              aria-labelledby={`project-sheet-title-${project.id}`}
              className={`relative rounded-[28px] sm:rounded-[36px] border stack-card-surface ${toneClass} overflow-hidden min-h-[66svh] sm:min-h-[70svh] lg:min-h-[74svh] flex items-center`}
            >
              <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Unified Left Editorial Column */}
                <div className="lg:col-span-5 space-y-5 sm:space-y-6">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="font-bold text-[var(--accent-primary)] tabular-nums">
                      {project.number} / {totalStr}
                    </span>
                    <span className="h-3 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
                    <span className="text-[var(--text-secondary)] truncate max-w-[220px]">
                      {content.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-[10px] text-[var(--text-muted)] tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h2
                      id={`project-sheet-title-${project.id}`}
                      className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.04]"
                    >
                      {content.title}
                    </h2>

                    <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                      {content.description}
                    </p>
                  </div>

                  <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {project.technologies.slice(0, 5).join(" · ")}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-accent inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform]"
                    >
                      <span>{liveDemoLabel}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <Link
                      href={`/${locale}/projects/${project.slug}`}
                      className="text-sm font-medium text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors"
                    >
                      {detailsLabel}
                    </Link>

                    {project.secondaryLiveUrl && (
                      <a
                        href={project.secondaryLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[var(--text-secondary)] underline underline-offset-8 decoration-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:decoration-[var(--accent-primary)] transition-colors"
                      >
                        Web App
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Unified Right Full 16:10 Screenshot Column (exact match to 1024x640 assets) */}
                <div className="lg:col-span-7">
                  <Link
                    href={`/${locale}/projects/${project.slug}`}
                    aria-label={`${detailsLabel} — ${content.title}`}
                    className="group/img block relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl aspect-[16/10] bg-[var(--bg-base)]"
                  >
                    <Image
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      width={1024}
                      height={640}
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      priority={index === 0}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.02]"
                    />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </StickyProjectStack>
    </section>
  );
}
