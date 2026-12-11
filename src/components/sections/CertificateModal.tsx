"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Award,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut
} from "lucide-react";
import { CertificateItem } from "@/data/certificates";
import { useTranslation } from "@/i18n/context";
import { ExternalLinkIcon } from "@/components/ui/Icons";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const accentPillMap: Record<CertificateItem["accent"], string> = {
  highlight:
    "border-[var(--accent-highlight)]/30 bg-[var(--accent-highlight)]/10 text-[var(--accent-highlight)]",
  primary:
    "border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]",
  secondary:
    "border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]"
};

export function CertificateModal({
  certificate,
  totalCount,
  currentIndex,
  onClose,
  onPrev,
  onNext
}: CertificateModalProps) {
  const { locale, t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const handleClose = useCallback(() => {
    setZoomed(false);
    setCopied(false);
    onClose();
  }, [onClose]);

  const handlePrev = useCallback(() => {
    setZoomed(false);
    setCopied(false);
    onPrev();
  }, [onPrev]);

  const handleNext = useCallback(() => {
    setZoomed(false);
    setCopied(false);
    onNext();
  }, [onNext]);

  const handleCopyCredential = useCallback(async () => {
    if (!certificate) return;
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Ignore clipboard failures in restricted browser contexts
    }
  }, [certificate]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!certificate) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowLeft" && totalCount > 1) {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight" && totalCount > 1) {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [certificate, totalCount, handleClose, handlePrev, handleNext]);

  if (!certificate) return null;

  const localized = certificate.translations[locale] || certificate.translations.en;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      data-lenis-prevent
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-surface)] shadow-2xl"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
              {certificate.number}
            </span>
            <span className="h-3.5 w-px bg-[var(--border-subtle)] shrink-0" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium truncate ${accentPillMap[certificate.accent]}`}
            >
              <ShieldCheck className="h-3 w-3 shrink-0" />
              <span className="truncate">{certificate.issuerShort}</span>
            </span>
            {totalCount > 1 && (
              <span className="hidden sm:inline-block font-mono text-[11px] text-[var(--text-muted)]">
                {currentIndex + 1} / {totalCount}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label={t.certificates.closeModal}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr]">
          {/* Preview stage */}
          <div className="relative flex flex-col justify-center p-4 sm:p-6 bg-[#07070b] border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
            <div
              className={`relative w-full overflow-auto rounded-xl border border-white/10 bg-[#0d0d14] p-2 sm:p-3 ${
                zoomed ? "max-h-[70dvh]" : ""
              }`}
              data-lenis-prevent
            >
              <div
                onClick={() => setZoomed((prev) => !prev)}
                className={`relative mx-auto transition-transform duration-300 ${
                  zoomed
                    ? "w-[140%] sm:w-[130%] cursor-zoom-out"
                    : "w-full cursor-zoom-in"
                }`}
              >
                <div className="relative aspect-[7/5] w-full overflow-hidden rounded-lg bg-[#0d0d14]">
                  <Image
                    src={certificate.imageSrc}
                    alt={`${localized.title} — ${certificate.issuer}`}
                    fill
                    sizes="(max-width: 1024px) 95vw, 62vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Details panel */}
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:p-7 gap-6 min-w-0">
            <div className="space-y-5 min-w-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-highlight)] mb-2">
                  {localized.track}
                </p>
                <h3
                  id="cert-modal-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]"
                >
                  {localized.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {localized.description}
              </p>

              {/* Metadata card */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] shrink-0">
                    <Award className="h-3.5 w-3.5" />
                    {t.certificates.issuerLabel}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)] text-right">
                    {certificate.issuer}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] shrink-0">
                    <Calendar className="h-3.5 w-3.5" />
                    {t.certificates.issuedLabel}
                  </span>
                  <time
                    dateTime={certificate.issuedIso}
                    className="font-mono text-xs text-[var(--text-primary)]"
                  >
                    {localized.issuedDisplay}
                  </time>
                </div>

                <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block text-[11px] text-[var(--text-muted)] mb-0.5">
                      {t.certificates.credentialIdLabel}
                    </span>
                    <span className="block font-mono text-xs text-[var(--text-secondary)] break-all">
                      {certificate.credentialId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCredential}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{t.certificates.copiedId}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.certificates.copyId}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Skills covered */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2.5">
                  {t.certificates.skillsLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-sm font-medium text-[var(--bg-base)] hover:opacity-90 transition-opacity"
              >
                <span>{t.certificates.verifyOfficialBtn}</span>
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>

              {totalCount > 1 && (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>{t.certificates.prevCert}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
                  >
                    <span>{t.certificates.nextCert}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
