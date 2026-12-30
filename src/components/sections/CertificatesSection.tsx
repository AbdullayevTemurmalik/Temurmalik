"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  ShieldCheck
} from "lucide-react";
import { ExternalLinkIcon } from "@/components/ui/Icons";
import { useTranslation } from "@/i18n/context";
import { CertificateCategory, certificates } from "@/data/certificates";
import { CertificateModal } from "./CertificateModal";

type FilterValue = "all" | CertificateCategory;

const STEP_SCROLL_PX = 270;

function getCardDeckStyle(offset: number): React.CSSProperties {
  if (offset < 0) {
    return {
      transform: "translate3d(0, -112%, 0) rotate(-6deg) scale(0.94)",
      opacity: 0,
      zIndex: 50,
      pointerEvents: "none"
    };
  }
  if (offset === 0) {
    return {
      transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)",
      opacity: 1,
      zIndex: 40,
      pointerEvents: "auto"
    };
  }
  if (offset === 1) {
    return {
      transform: "translate3d(14px, 14px, 0) rotate(2.6deg) scale(0.96)",
      opacity: 0.94,
      zIndex: 30,
      pointerEvents: "none"
    };
  }
  if (offset === 2) {
    return {
      transform: "translate3d(-14px, 26px, 0) rotate(-2.4deg) scale(0.92)",
      opacity: 0.82,
      zIndex: 20,
      pointerEvents: "none"
    };
  }
  if (offset === 3) {
    return {
      transform: "translate3d(16px, 36px, 0) rotate(3.4deg) scale(0.88)",
      opacity: 0.58,
      zIndex: 10,
      pointerEvents: "none"
    };
  }
  return {
    transform: "translate3d(0, 42px, 0) scale(0.84)",
    opacity: 0,
    zIndex: 1,
    pointerEvents: "none"
  };
}

export function CertificatesSection() {
  const { locale, t } = useTranslation();
  const isUz = locale === "uz";
  const isRu = locale === "ru";

  const runwayRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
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

  const count = visibleCertificates.length;
  const safeActiveIndex = Math.min(activeIndex, Math.max(0, count - 1));
  const activeCert = visibleCertificates[safeActiveIndex];
  const localized = activeCert.translations[locale] || activeCert.translations.en;
  const activeModalCert =
    modalIndex !== null ? visibleCertificates[modalIndex] ?? null : null;

  const isCopied = copiedId === activeCert.credentialId;
  const progressPct = count > 0 ? ((safeActiveIndex + 1) / count) * 100 : 0;
  const scrollHint = isUz
    ? "Scroll qiling — keyingisi ochiladi"
    : isRu
      ? "Листайте — откроется следующий"
      : "Scroll to flip";

  // Single passive scroll listener gated strictly by IntersectionObserver (desktop only)
  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway || count <= 1 || typeof window === "undefined") return;

    const desktopMql = window.matchMedia("(min-width: 1024px)");
    let rafId: number | null = null;
    let isListening = false;

    const syncIndexFromScroll = () => {
      rafId = null;
      if (!desktopMql.matches) return;

      const rect = runway.getBoundingClientRect();
      const stickyOffset = 78;
      const stageHeight = Math.max(540, window.innerHeight - stickyOffset);
      const scrollable = Math.max(1, runway.offsetHeight - stageHeight);
      const passed = Math.max(0, Math.min(scrollable, stickyOffset - rect.top));
      const ratio = passed / scrollable;
      const nextIdx = Math.min(count - 1, Math.floor(ratio * count));

      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(syncIndexFromScroll);
    };

    const attach = () => {
      if (isListening || !desktopMql.matches) return;
      isListening = true;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      schedule();
    };

    const detach = () => {
      if (!isListening) return;
      isListening = false;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          attach();
        } else {
          detach();
        }
      },
      { rootMargin: "150px 0px 150px 0px" }
    );

    observer.observe(runway);
    const onBpChange = () => {
      if (desktopMql.matches) {
        attach();
      } else {
        detach();
      }
    };
    desktopMql.addEventListener("change", onBpChange);

    return () => {
      observer.disconnect();
      detach();
      desktopMql.removeEventListener("change", onBpChange);
    };
  }, [count]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const jumpToCertificate = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(count - 1, targetIdx));
      setActiveIndex(clamped);

      const runway = runwayRef.current;
      if (
        runway &&
        count > 1 &&
        typeof window !== "undefined" &&
        window.matchMedia("(min-width: 1024px)").matches
      ) {
        const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
        const stickyOffset = 78;
        const stageHeight = Math.max(540, window.innerHeight - stickyOffset);
        const scrollable = Math.max(1, runway.offsetHeight - stageHeight);
        const stepCenter = ((clamped + 0.5) / count) * scrollable;
        window.scrollTo({
          top: Math.max(0, runwayTop - stickyOffset + stepCenter),
          behavior: "smooth"
        });
      }
    },
    [count]
  );

  const handleFilterChange = (nextFilter: FilterValue) => {
    setFilter(nextFilter);
    setActiveIndex(0);
    setModalIndex(null);
  };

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
      // Ignore clipboard failures in restricted contexts
    }
  }, []);

  const handlePrevModal = useCallback(() => {
    if (count <= 1) return;
    setModalIndex((prev) => (prev === null ? 0 : (prev - 1 + count) % count));
  }, [count]);

  const handleNextModal = useCallback(() => {
    if (count <= 1) return;
    setModalIndex((prev) => (prev === null ? 0 : (prev + 1) % count));
  }, [count]);

  const runwayHeightStyle =
    count > 1
      ? ({
          "--cert-runway-h": `calc(100svh - 78px + ${(count - 1) * STEP_SCROLL_PX}px)`
        } as React.CSSProperties)
      : undefined;

  return (
    <section
      id="certificates"
      aria-label={t.certificates.heading}
      className="relative w-full border-t border-[var(--border-subtle)] bg-[var(--bg-base)] scroll-mt-20"
    >
      {/* Full-Bleed Edge-to-Edge 50/50 Pinned Runway */}
      <div
        ref={runwayRef}
        style={runwayHeightStyle}
        className={count > 1 ? "relative lg:h-[var(--cert-runway-h)]" : "relative"}
      >
        <div className="lg:sticky lg:top-[78px] w-full lg:h-[calc(100svh-78px)] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-x-clip">
          {/* LEFT HALF (50%): Full-Height Tonal Gallery with Stacked Deck of All 13 Certificates */}
          <div className="lg:col-span-6 relative sheet-mint border-b lg:border-b-0 lg:border-e border-[var(--border-subtle)] flex flex-col justify-between px-5 sm:px-10 lg:px-12 xl:px-16 py-10 sm:py-12 lg:py-10 overflow-hidden">
            {/* Subtle architectural grid backdrop */}
            <div
              className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Minimal Section Eyebrow + Deck Counter (left half) */}
            <div className="relative z-10 flex items-center justify-between gap-3 font-mono text-xs">
              <span className="font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                {t.certificates.label}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)]/85 border border-[var(--border-subtle)] text-[var(--text-primary)] font-bold tabular-nums">
                {String(safeActiveIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>

            {/* Center: Full-Scale Physical Pile of All 13 Certificate Images */}
            <div className="relative z-10 flex-1 flex items-center justify-center py-8 sm:py-10 lg:py-6">
              <div className="relative aspect-[7/5] w-full max-w-[660px] mx-auto">
                {visibleCertificates.map((cert, idx) => {
                  const offset = idx - safeActiveIndex;
                  // Keep only active + nearby deck layers mounted to prevent older phones from allocating 13 GPU textures at once
                  if (offset < -1 || offset > 4) return null;

                  const certLoc = cert.translations[locale] || cert.translations.en;
                  const isCurrent = offset === 0;
                  const shouldLoadEager = Math.abs(offset) <= 2;

                  return (
                    <div
                      key={cert.id}
                      style={{
                        ...getCardDeckStyle(offset),
                        transition:
                          "transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease"
                      }}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 ${Math.abs(offset) <= 1 ? "will-change-transform" : ""}`}
                    >
                      <button
                        type="button"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={() => isCurrent && setModalIndex(idx)}
                        aria-label={`${t.certificates.previewBtn}: ${certLoc.title}`}
                        className="group/deck relative block w-full h-full rounded-2xl border border-white/15 bg-[#07070b] p-2.5 sm:p-4 shadow-[0_28px_60px_-22px_rgba(0,0,0,0.48)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                      >
                        <div className="relative w-full h-full overflow-hidden rounded-xl bg-[#0d0d14]">
                          <Image
                            src={cert.imageSrc}
                            alt={`${certLoc.title} — ${cert.issuer}`}
                            fill
                            sizes="(max-width: 1024px) 92vw, 46vw"
                            loading={shouldLoadEager ? "eager" : "lazy"}
                            className="object-contain"
                          />
                        </div>

                        {isCurrent && (
                          <span
                            aria-hidden="true"
                            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md opacity-0 group-hover/deck:opacity-100 transition-opacity absolute bottom-5 right-5"
                          >
                            <Expand className="w-3 h-3" />
                            <span>{t.certificates.previewBtn}</span>
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Subtle Progress Line */}
            <div className="relative z-10 flex items-center gap-3">
              <div className="h-1 flex-1 rounded-full bg-[var(--bg-surface)]/70 overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-primary)] rounded-full transition-[width] duration-300 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="hidden lg:inline font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                ↓ {scrollHint}
              </span>
            </div>
          </div>

          {/* RIGHT HALF (50%): Clean Spacious Full-Height Details & Controls */}
          <div className="lg:col-span-6 bg-[var(--bg-base)] flex flex-col justify-between px-6 sm:px-10 lg:px-12 xl:px-16 py-10 sm:py-12 lg:py-10 gap-8">
            {/* Top Bar: Inline Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3">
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
                      onClick={() => handleFilterChange(tab.id)}
                      className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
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

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-3 py-1.5 font-mono text-[11px] text-[var(--accent-primary)]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.certificates.verifiedBadge}</span>
              </span>
            </div>

            {/* Center: Full Balanced Active Certificate Details */}
            <div key={activeCert.id} className="my-auto space-y-5 sm:space-y-6 animate-fade-in max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[var(--text-primary)]">
                  <Award className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{activeCert.issuer}</span>
                </span>
                <span className="text-[var(--text-muted)]">
                  <time dateTime={activeCert.issuedIso}>{localized.issuedDisplay}</time>
                </span>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)] font-semibold">
                  {localized.track}
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-bold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.05]">
                  {localized.title}
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {localized.description}
              </p>

              <p className="font-mono text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {activeCert.skills.join(" · ")}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-xs">
                <a
                  href={activeCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform]"
                >
                  <span>{t.certificates.verifyBtn}</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyId(activeCert.credentialId)}
                  title={activeCert.credentialId}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
                >
                  <span>ID: {activeCert.shortCredentialId}</span>
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-70 shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setModalIndex(safeActiveIndex)}
                  className="text-sm font-sans font-medium text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--border-hover)] hover:decoration-[var(--accent-primary)] transition-colors cursor-pointer"
                >
                  {t.certificates.previewBtn}
                </button>
              </div>
            </div>

            {/* Bottom Controls: Dots + Prev/Next */}
            {count > 1 && (
              <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {visibleCertificates.map((c, idx) => {
                    const isDotActive = idx === safeActiveIndex;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => jumpToCertificate(idx)}
                        aria-label={`${idx + 1} / ${count}`}
                        aria-current={isDotActive ? "true" : undefined}
                        className={`h-2 rounded-full transition-all duration-250 cursor-pointer ${
                          isDotActive
                            ? "w-7 bg-[var(--accent-primary)]"
                            : "w-2 bg-[var(--border-hover)] hover:bg-[var(--text-muted)]"
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => jumpToCertificate(safeActiveIndex - 1)}
                    disabled={safeActiveIndex === 0}
                    aria-label={t.certificates.prevCert}
                    className="w-11 h-11 flex items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToCertificate(safeActiveIndex + 1)}
                    disabled={safeActiveIndex === count - 1}
                    aria-label={t.certificates.nextCert}
                    className="w-11 h-11 flex items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={activeModalCert}
        totalCount={count}
        currentIndex={modalIndex ?? 0}
        onClose={() => setModalIndex(null)}
        onPrev={handlePrevModal}
        onNext={handleNextModal}
      />
    </section>
  );
}
