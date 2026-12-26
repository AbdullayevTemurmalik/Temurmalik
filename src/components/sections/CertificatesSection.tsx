"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Award, Check, Copy, Expand, ShieldCheck } from "lucide-react";
import { StickyProjectStack } from "@/components/projects/StickyProjectStack";
import { ExternalLinkIcon } from "@/components/ui/Icons";
import { useTranslation } from "@/i18n/context";
import { CertificateCategory, certificates } from "@/data/certificates";
import { CertificateModal } from "./CertificateModal";

type FilterValue = "all" | CertificateCategory;

const CERT_TONES = [
  "sheet-mint",
  "sheet-blue",
  "sheet-stone",
  "sheet-sage",
  "sheet-slate"
] as const;

export function CertificatesSection() {
  const { locale, t } = useTranslation();

  const copyTimerRef = useRef<number | null>(null);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
    [t.certificates.filterAll, t.certificates.filterAi, t.certificates.filterEngineering]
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

  const handleCopyId = useCallback(async (credentialId: string) => {
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(credentialId);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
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
      prev === null ? 0 : (prev - 1 + visibleCertificates.length) % visibleCertificates.length
    );
  }, [visibleCertificates.length]);

  const handleNextModal = useCallback(() => {
    if (visibleCertificates.length <= 1) return;
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % visibleCertificates.length
    );
  }, [visibleCertificates.length]);

  const totalCountStr = String(visibleCertificates.length).padStart(2, "0");

  return (
    <section
      id="certificates"
      className="pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 border-t border-[var(--border-subtle)] bg-[var(--bg-base)] scroll-mt-20"
    >
      {/* Editorial Section Header + Filters */}
      <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pb-10 sm:pb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
              {t.certificates.label}
            </span>
            <span className="h-px w-8 bg-[var(--border-subtle)]" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.05]">
            {t.certificates.heading}
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {t.certificates.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-3.5 py-2 text-xs font-mono text-[var(--accent-primary)]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {t.certificates.verifiedCountLabel.replace("{count}", String(certificates.length))}
            </span>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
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
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--text-primary)] text-[var(--bg-base)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[10px] opacity-75 tabular-nums">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Individual Full-Width Sticky Stacking Certificate Sheets (1 by 1) */}
      <div className="px-2 sm:px-3 lg:px-4">
        <StickyProjectStack variant="certificates">
          {visibleCertificates.map((cert, index) => {
            const localized = cert.translations[locale] || cert.translations.en;
            const toneClass = CERT_TONES[index % CERT_TONES.length];
            const isCopied = copiedId === cert.credentialId;

            return (
              <article
                key={cert.id}
                className={`relative rounded-[28px] sm:rounded-[36px] border stack-card-surface ${toneClass} overflow-hidden min-h-[62svh] sm:min-h-[68svh] lg:min-h-[72svh] flex items-center`}
              >
                <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
                  {/* Left: Large Crisp Certificate Preview */}
                  <div className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-label={`${t.certificates.previewBtn}: ${localized.title}`}
                      className="group/cert relative block w-full rounded-2xl border border-white/15 bg-[#07070b] p-3 sm:p-4 shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                    >
                      <div className="relative aspect-[7/5] w-full overflow-hidden rounded-xl bg-[#0d0d14]">
                        <Image
                          src={cert.imageSrc}
                          alt={`${localized.title} — ${cert.issuer}`}
                          fill
                          sizes="(max-width: 1024px) 92vw, 48vw"
                          loading={index < 2 ? "eager" : "lazy"}
                          className="object-contain transition-transform duration-500 ease-out group-hover/cert:scale-[1.02]"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md opacity-0 group-hover/cert:opacity-100 transition-opacity absolute bottom-6 right-6"
                      >
                        <Expand className="w-3 h-3" />
                        <span>{t.certificates.previewBtn}</span>
                      </span>
                    </button>
                  </div>

                  {/* Right: Clean Editorial Metadata, Skills & Actions */}
                  <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                      <span className="font-bold text-[var(--accent-primary)] tabular-nums">
                        {String(index + 1).padStart(2, "0")} / {totalCountStr}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[var(--text-primary)]">
                        <Award className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{cert.issuer}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/12 px-2.5 py-1 text-[var(--accent-primary)]">
                        <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                        <span>{t.certificates.verifiedBadge}</span>
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                        {localized.track} · <time dateTime={cert.issuedIso}>{localized.issuedDisplay}</time>
                      </p>
                      <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.06]">
                        {localized.title}
                      </h3>
                    </div>

                    <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl">
                      {localized.description}
                    </p>

                    <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)]">
                      {cert.skills.join(" · ")}
                    </p>

                    {/* Copy ID + Verify + Fullscreen Preview */}
                    <div className="pt-3 flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-xs">
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform]"
                      >
                        <span>{t.certificates.verifyBtn}</span>
                        <ExternalLinkIcon className="w-3.5 h-3.5 shrink-0" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopyId(cert.credentialId)}
                        title={cert.credentialId}
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
                      >
                        <span>ID: {cert.shortCredentialId}</span>
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-70 shrink-0" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        className="text-sm font-sans font-medium text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors cursor-pointer"
                      >
                        {t.certificates.previewBtn}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </StickyProjectStack>
      </div>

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
