"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Award, Check, Copy, Expand, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/components/ui/ScrollReveal";
import { ExternalLinkIcon } from "@/components/ui/Icons";
import { useTranslation } from "@/i18n/context";
import {
  CertificateCategory,
  CertificateItem,
  certificates
} from "@/data/certificates";
import { CertificateModal } from "./CertificateModal";

type FilterValue = "all" | CertificateCategory;

const accentGlowMap: Record<CertificateItem["accent"], string> = {
  highlight:
    "border-[var(--accent-highlight)]/30 bg-[var(--accent-highlight)]/10 text-[var(--accent-highlight)]",
  primary:
    "border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]",
  secondary:
    "border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]"
};

export function CertificatesSection() {
  const { locale, t } = useTranslation();
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold: 0.01,
    rootMargin: "80px 0px -20px 0px"
  });

  const [filter, setFilter] = useState<FilterValue>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const filterTabs = useMemo(
    () => [
      { id: "all" as const, label: t.certificates.filterAll, count: certificates.length },
      {
        id: "ai" as const,
        label: t.certificates.filterAi,
        count: certificates.filter((c) => c.category === "ai").length
      },
      {
        id: "engineering" as const,
        label: t.certificates.filterEngineering,
        count: certificates.filter((c) => c.category === "engineering").length
      }
    ],
    [
      t.certificates.filterAll,
      t.certificates.filterAi,
      t.certificates.filterEngineering
    ]
  );

  const visibleCertificates = useMemo(() => {
    if (filter === "all") return certificates;
    return certificates.filter((cert) => cert.category === filter);
  }, [filter]);

  const activeCertificate =
    selectedIndex !== null ? visibleCertificates[selectedIndex] ?? null : null;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCardMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  }, []);

  const handleFilterChange = useCallback((nextFilter: FilterValue) => {
    setFilter(nextFilter);
    setSelectedIndex(null);
  }, []);

  const handleCopyId = useCallback(async (credentialId: string) => {
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(credentialId);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Ignore clipboard failures in restricted browser contexts
    }
  }, []);

  const handlePrevModal = useCallback(() => {
    if (visibleCertificates.length <= 1) return;
    setSelectedIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + visibleCertificates.length) % visibleCertificates.length
    );
  }, [visibleCertificates.length]);

  const handleNextModal = useCallback(() => {
    if (visibleCertificates.length <= 1) return;
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % visibleCertificates.length
    );
  }, [visibleCertificates.length]);

  return (
    <section
      id="certificates"
      className="py-20 sm:py-28 bg-[var(--bg-surface)]/30 border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            label={t.certificates.label}
            title={t.certificates.heading}
            subtitle={t.certificates.subtitle}
            className="mb-0"
          />

          <div className="flex flex-wrap items-center gap-3">
            {/* Verified total pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2 text-xs font-mono text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {t.certificates.verifiedCountLabel.replace(
                  "{count}",
                  String(certificates.length)
                )}
              </span>
            </div>

            {/* Category filter tabs */}
            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
              role="group"
              aria-label={t.certificates.heading}
            >
              {filterTabs.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-[var(--text-primary)] text-[var(--bg-base)] shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? "opacity-75" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Certificate Cards Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {visibleCertificates.map((cert, index) => {
            const localized = cert.translations[locale] || cert.translations.en;
            const isCopied = copiedId === cert.credentialId;

            return (
              <article
                key={cert.id}
                onMouseMove={handleCardMouseMove}
                style={{ transitionDelay: `${index * 90}ms` }}
                className={`group spotlight-radial surface-card relative flex flex-col overflow-hidden rounded-2xl transition-all duration-500 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                {/* Certificate frame */}
                <div className="relative p-3 sm:p-4 bg-[#07070b] border-b border-[var(--border-subtle)]">
                  {/* Top floating pills */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                        {cert.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium truncate ${accentGlowMap[cert.accent]}`}
                      >
                        <Award className="h-3 w-3 shrink-0" />
                        <span className="truncate">{cert.issuerShort}</span>
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400 shrink-0">
                      <ShieldCheck className="h-3 w-3" />
                      <span>{t.certificates.verifiedBadge}</span>
                    </span>
                  </div>

                  {/* Preview button wrapping certificate artwork */}
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`${t.certificates.previewBtn}: ${localized.title}`}
                    className="group/preview relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d14] p-2 sm:p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] cursor-pointer"
                  >
                    <div className="relative aspect-[7/5] w-full overflow-hidden rounded-lg bg-[#0d0d14]">
                      <Image
                        src={cert.imageSrc}
                        alt={`${localized.title} — ${cert.issuer}`}
                        fill
                        sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 560px"
                        className="object-contain transition-transform duration-500 group-hover/preview:scale-[1.02]"
                      />
                    </div>

                    {/* Subtle desktop hover affordance */}
                    <span className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 text-[11px] font-mono text-white backdrop-blur-md opacity-0 translate-y-1 transition-all duration-300 group-hover/preview:opacity-100 group-hover/preview:translate-y-0 absolute bottom-3.5 right-3.5">
                      <Expand className="h-3 w-3" />
                      <span>{t.certificates.previewBtn}</span>
                    </span>
                  </button>
                </div>

                {/* Details */}
                <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6 gap-5 min-w-0">
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-highlight)] mb-1">
                          {localized.track}
                        </p>
                        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-highlight)] transition-colors">
                          {localized.title}
                        </h3>
                      </div>

                      <time
                        dateTime={cert.issuedIso}
                        className="font-mono text-[11px] text-[var(--text-muted)] shrink-0 pt-1"
                      >
                        {localized.issuedDisplay}
                      </time>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {localized.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Credential footer */}
                  <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopyId(cert.credentialId)}
                      title={cert.credentialId}
                      className="inline-flex items-center justify-between sm:justify-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer min-w-0"
                    >
                      <span className="text-[var(--text-muted)] shrink-0">
                        {t.certificates.credentialIdLabel}:
                      </span>
                      <span className="truncate text-[var(--text-primary)]">
                        {cert.shortCredentialId}
                      </span>
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 shrink-0 opacity-75" />
                      )}
                    </button>

                    <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-hover)] transition-colors cursor-pointer"
                      >
                        <Expand className="h-3.5 w-3.5" />
                        <span>{t.certificates.previewBtn}</span>
                      </button>

                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-base)] hover:opacity-90 transition-opacity"
                      >
                        <span>{t.certificates.verifyBtn}</span>
                        <ExternalLinkIcon className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>

      <CertificateModal
        certificate={activeCertificate}
        totalCount={visibleCertificates.length}
        currentIndex={selectedIndex ?? 0}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrevModal}
        onNext={handleNextModal}
      />
    </section>
  );
}
