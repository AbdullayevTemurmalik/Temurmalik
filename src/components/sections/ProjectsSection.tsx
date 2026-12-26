"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { localizedProjects } from "@/data/localizedProjects";
import { StickyProjectStack } from "@/components/projects/StickyProjectStack";
import { GitHubIcon } from "@/components/ui/Icons";
import { useTranslation } from "@/i18n/context";

const SHEET_TONES = ["sheet-mint", "sheet-sage", "sheet-stone"] as const;

export function ProjectsSection() {
  const { t, locale } = useTranslation();

  const isUz = locale === "uz";
  const isRu = locale === "ru";
  const liveDemoLabel = isUz ? "Demoni ochish" : isRu ? "Открыть демо" : "Open live demo";
  const detailsLabel = isUz ? "Batafsil" : isRu ? "Подробнее" : "Case study";

  return (
    <section
      id="projects"
      aria-label={t.nav.projects}
      className="relative pt-4 sm:pt-6 px-2 sm:px-3 lg:px-4 scroll-mt-20"
    >
      {/* Full-Width Edge-to-Edge Tonal Sticky Stacking Project Sheets */}
      <StickyProjectStack variant="projects">
        {localizedProjects.map((project, index) => {
          const content = project.translations[locale] || project.translations.en;
          const toneClass = SHEET_TONES[index % SHEET_TONES.length];
          const isSplitHero = index === 0;

          return (
            <article
              key={project.id}
              aria-labelledby={`project-sheet-title-${project.id}`}
              className={`relative rounded-[28px] sm:rounded-[36px] border stack-card-surface ${toneClass} overflow-hidden flex flex-col justify-between min-h-[76svh] sm:min-h-[84svh] lg:min-h-[86svh]`}
            >
              {isSplitHero ? (
                /* Composition A (like Screenshot 2): Bold Left Editorial + Large Right Visual */
                <div className="flex-1 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <h2
                      id={`project-sheet-title-${project.id}`}
                      className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.04]"
                    >
                      {content.title}
                    </h2>

                    <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                      {content.description}
                    </p>

                    <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)]">
                      {project.technologies.slice(0, 5).join(", ")}
                    </p>

                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform]"
                      >
                        {liveDemoLabel}
                      </a>

                      <Link
                        href={`/${locale}/projects/${project.slug}`}
                        className="text-sm font-medium text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors"
                      >
                        {detailsLabel}
                      </Link>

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

                  <div className="lg:col-span-7">
                    <Link
                      href={`/${locale}/projects/${project.slug}`}
                      aria-label={`${detailsLabel} — ${content.title}`}
                      className="group/img block relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl aspect-[16/10] bg-[var(--bg-base)]"
                    >
                      <Image
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        width={1280}
                        height={800}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        priority
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.02]"
                      />
                    </Link>
                  </div>
                </div>
              ) : (
                /* Composition B (like Screenshots 3 & 4): Split Top Header + Giant Centered Screenshot */
                <div className="flex-1 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 lg:pt-16 pb-0 flex flex-col justify-between gap-8 sm:gap-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    <div className="lg:col-span-6">
                      <h2
                        id={`project-sheet-title-${project.id}`}
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.04]"
                      >
                        {content.title}
                      </h2>
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                      <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                        {content.description}
                      </p>

                      <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)]">
                        {project.technologies.slice(0, 5).join(", ")}
                      </p>

                      <div className="flex flex-wrap items-center gap-5 pt-1">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-accent inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform]"
                        >
                          {liveDemoLabel}
                        </a>

                        {project.secondaryLiveUrl && (
                          <a
                            href={project.secondaryLiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors"
                          >
                            Web App
                          </a>
                        )}

                        <Link
                          href={`/${locale}/projects/${project.slug}`}
                          className="text-sm font-medium text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors"
                        >
                          {detailsLabel}
                        </Link>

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
                  </div>

                  {/* Wide Rising Showcase Screenshot */}
                  <div className="w-full max-w-[1040px] mx-auto mt-auto">
                    <Link
                      href={`/${locale}/projects/${project.slug}`}
                      aria-label={`${detailsLabel} — ${content.title}`}
                      className="group/img block relative rounded-t-2xl overflow-hidden border border-b-0 border-black/10 dark:border-white/10 shadow-2xl aspect-[16/9] bg-[var(--bg-base)]"
                    >
                      <Image
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        width={1280}
                        height={720}
                        sizes="(max-width: 1024px) 100vw, 80vw"
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.02]"
                      />
                    </Link>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </StickyProjectStack>
    </section>
  );
}
