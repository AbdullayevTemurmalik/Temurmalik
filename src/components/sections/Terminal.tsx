"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useTranslation } from "@/i18n/context";

type TerminalTab = "whoami" | "uptime" | "profile" | "projects" | "status";

export function Terminal() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<TerminalTab>("whoami");
  const [visibleSteps, setVisibleSteps] = useState<number>(1);
  const { t, locale } = useTranslation();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const raf = requestAnimationFrame(() => setVisibleSteps(5));
      return () => cancelAnimationFrame(raf);
    }

    let current = 1;
    const interval = setInterval(() => {
      current += 1;
      setVisibleSteps(current);
      if (current >= 5) {
        clearInterval(interval);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleTabClick = (tab: TerminalTab) => {
    setActiveTab(tab);
    setVisibleSteps(5);
  };

  const fullTerminalText = `temurmalik@portfolio — zsh
$ whoami
${siteConfig.fullName}
${t.terminal.role}
${t.terminal.focusLabel}: ${t.terminal.focusValue}

$ uptime
3 ${t.terminal.yearsUnit} (${t.terminal.uptimeDesc})

$ cat profile.json
{
  "age": ${siteConfig.age},
  "location": "${siteConfig.location}",
  "projects": "${siteConfig.projectsCount}",
  "clients": "${siteConfig.clientsCount}",
  "focus": ["Backend", "AI", "Full-Stack", "Rust"]
}

$ ls projects/
runcode-web/  muborak/  donik-coach-ai/  al-harameen/

$ status
${t.terminal.statusText}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(fullTerminalText);
      setCopied(true);
      setVisibleSteps(5);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const blockClass = (tab: TerminalTab) =>
    `animate-terminal-step rounded-lg px-2.5 py-1.5 transition-[opacity,background-color] duration-200 ${
      activeTab === tab
        ? "opacity-100 bg-[var(--accent-primary)]/[0.06]"
        : "opacity-85 hover:opacity-100"
    }`;

  return (
    <div
      translate="no"
      className="terminal-window w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[0_28px_70px_-24px_rgba(15,23,42,0.28),0_2px_8px_rgba(15,23,42,0.06)] overflow-hidden font-mono text-[12px] sm:text-[13px] leading-snug select-text"
      aria-label="Interactive macOS Developer Terminal"
    >
      {/* Authentic macOS Title Bar */}
      <div className="relative flex items-center justify-between px-4 py-3 bg-[var(--bg-base)]/90 border-b border-[var(--border-subtle)] select-none">
        {/* Traffic Light Window Controls */}
        <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
        </div>

        {/* Centered Window Title */}
        <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 text-[11px] font-medium text-[var(--text-muted)] tracking-tight whitespace-nowrap">
          {siteConfig.terminal.user}@{siteConfig.terminal.host} — zsh
        </span>

        {/* Copy Button */}
        <button
          type="button"
          onClick={copyToClipboard}
          aria-live="polite"
          className="text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-secondary)] cursor-pointer shrink-0"
          title="Copy terminal session"
        >
          {copied ? t.terminal.copied : t.terminal.copy}
        </button>
      </div>

      {/* Clean macOS Tab Strip */}
      <div
        role="tablist"
        aria-label="Terminal sections"
        className="flex items-center flex-wrap gap-1 px-3 py-2 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]/70 text-[11px]"
      >
        {(["whoami", "uptime", "profile", "projects", "status"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => handleTabClick(tab)}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab
                ? "bg-[var(--accent-primary)]/14 text-[var(--accent-primary)] font-semibold border border-[var(--accent-primary)]/30"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-transparent"
            }`}
          >
            ${tab}
          </button>
        ))}
      </div>

      {/* Scroll-Free Natural macOS Terminal Body */}
      <div className="p-4 sm:p-5 text-[var(--text-secondary)] space-y-2.5">
        {/* Command 1: whoami */}
        {visibleSteps >= 1 && (
          <div className={blockClass("whoami")}>
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <span className="text-[var(--accent-primary)] font-semibold">~ %</span>
              <span className="text-[var(--accent-secondary)]">whoami</span>
            </div>
            <div
              className={`mt-1 pl-3 border-l text-[var(--text-primary)] space-y-0.5 ${
                activeTab === "whoami" ? "border-[var(--accent-primary)]" : "border-[var(--border-subtle)]"
              }`}
            >
              <p className="font-semibold text-[var(--text-primary)]">{siteConfig.fullName}</p>
              <p className="text-[var(--text-secondary)] text-xs">
                {t.terminal.role} · {t.terminal.focusValue}
              </p>
            </div>
          </div>
        )}

        {/* Command 2: uptime */}
        {visibleSteps >= 2 && (
          <div className={blockClass("uptime")}>
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <span className="text-[var(--accent-primary)] font-semibold">~ %</span>
              <span className="text-[var(--accent-secondary)]">uptime</span>
            </div>
            <p
              className={`mt-1 pl-3 border-l text-xs ${
                activeTab === "uptime" ? "border-[var(--accent-primary)]" : "border-[var(--border-subtle)]"
              }`}
            >
              <span className="text-[var(--accent-primary)] font-semibold tabular-nums">
                3 {t.terminal.yearsUnit}
              </span>{" "}
              <span className="text-[var(--text-muted)]">({t.terminal.uptimeDesc})</span>
            </p>
          </div>
        )}

        {/* Command 3: cat profile.json */}
        {visibleSteps >= 3 && (
          <div className={blockClass("profile")}>
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <span className="text-[var(--accent-primary)] font-semibold">~ %</span>
              <span className="text-[var(--accent-secondary)]">cat profile.json</span>
            </div>
            <pre
              className={`mt-1 pl-3 border-l text-[var(--text-secondary)] text-[11.5px] sm:text-xs font-mono leading-relaxed overflow-x-auto ${
                activeTab === "profile" ? "border-[var(--accent-primary)]" : "border-[var(--border-subtle)]"
              }`}
            >
{`{
  "age": ${siteConfig.age}, "location": "${siteConfig.location}",
  "projects": "${siteConfig.projectsCount}", "clients": "${siteConfig.clientsCount}",
  "focus": ["Backend", "AI", "Full-Stack", "Rust"]
}`}
            </pre>
          </div>
        )}

        {/* Command 4: ls projects/ — All 4 real projects cleanly on one line */}
        {visibleSteps >= 4 && (
          <div className={blockClass("projects")}>
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <span className="text-[var(--accent-primary)] font-semibold">~ %</span>
              <span className="text-[var(--accent-secondary)]">ls projects/</span>
            </div>
            <div
              className={`mt-1 pl-3 border-l flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ${
                activeTab === "projects" ? "border-[var(--accent-primary)]" : "border-[var(--border-subtle)]"
              }`}
            >
              <Link
                href={`/${locale}/projects/runcode-web`}
                className="text-[var(--accent-primary)] hover:underline whitespace-nowrap"
              >
                runcode-web/
              </Link>
              <Link
                href={`/${locale}/projects/muborak`}
                className="text-[var(--text-primary)] hover:underline whitespace-nowrap"
              >
                muborak/
              </Link>
              <Link
                href={`/${locale}/projects/donik-coach-ai`}
                className="text-[var(--accent-secondary)] hover:underline whitespace-nowrap"
              >
                donik-coach-ai/
              </Link>
              <Link
                href={`/${locale}/projects/al-harameen`}
                className="text-[var(--accent-highlight)] hover:underline whitespace-nowrap"
              >
                al-harameen/
              </Link>
            </div>
          </div>
        )}

        {/* Command 5: status */}
        {visibleSteps >= 5 && (
          <div className={blockClass("status")}>
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <span className="text-[var(--accent-primary)] font-semibold">~ %</span>
              <span className="text-[var(--accent-secondary)]">status</span>
            </div>
            <div
              className={`mt-1 pl-3 border-l text-xs text-[var(--text-secondary)] flex items-center gap-2 ${
                activeTab === "status" ? "border-[var(--accent-primary)]" : "border-[var(--border-subtle)]"
              }`}
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#28C840] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#28C840]" />
              </span>
              <span>{t.terminal.statusText}</span>
            </div>
          </div>
        )}

        {/* Active blinking zsh prompt */}
        <div className="pt-1 px-2.5 flex items-center gap-2 text-[var(--text-secondary)]" aria-hidden="true">
          <span className="text-[var(--accent-primary)] font-semibold">~ %</span>
          <span className="inline-block w-2 h-4 bg-[var(--accent-primary)] rounded-[1px] animate-cursor-blink" />
          {visibleSteps < 5 && (
            <span className="text-[10px] text-[var(--text-muted)] animate-pulse">
              running…
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
