"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoreHorizontal, ArrowRight } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { InstagramIcon, TelegramIcon, GitHubIcon } from "@/components/ui/Icons";
import { useTranslation } from "@/i18n/context";
import { servicesCopyByLocale, extraUiCopyByLocale } from "@/data/services";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { siteConfig } from "@/config/site";

const MORE_MENU_TITLE: Record<string, string> = {
  uz: "Boshqa ma’lumotlar",
  ru: "Другие разделы",
  en: "More sections"
};

const MOBILE_SOCIAL_LINKS = [
  {
    key: "telegram",
    name: "Telegram",
    url: siteConfig.social.telegram.url,
    icon: TelegramIcon
  },
  {
    key: "instagram",
    name: "Instagram",
    url: siteConfig.social.instagram.url,
    icon: InstagramIcon
  },
  {
    key: "github",
    name: "GitHub",
    url: siteConfig.social.github.url,
    icon: GitHubIcon
  }
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const pathname = usePathname();
  const { t, locale } = useTranslation();
  const servicesNavLabel = (servicesCopyByLocale[locale] || servicesCopyByLocale.en).navLabel;
  const extraCopy = extraUiCopyByLocale[locale] || extraUiCopyByLocale.en;
  const moreTitle = MORE_MENU_TITLE[locale] || MORE_MENU_TITLE.en;

  const activeSectionRef = useRef<string>("");
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moreHoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moreWrapperRef = useRef<HTMLDivElement>(null);
  const moreTriggerRef = useRef<HTMLButtonElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isHome =
    pathname === `/${locale}` || pathname === "/" || pathname === `/${locale}/`;

  const primaryItems = [
    { label: t.nav.projects, href: `/${locale}#projects`, sectionId: "projects" },
    { label: t.nav.about, href: `/${locale}#about`, sectionId: "about" },
    { label: servicesNavLabel, href: `/${locale}#services`, sectionId: "services" }
  ];

  const moreItems = [
    { label: t.nav.expertise, href: `/${locale}#expertise`, sectionId: "expertise" },
    { label: t.nav.techStack, href: `/${locale}#tech-stack`, sectionId: "tech-stack" },
    { label: extraCopy.processLabel, href: `/${locale}#approach`, sectionId: "approach" },
    { label: t.nav.certificates, href: `/${locale}#certificates`, sectionId: "certificates" }
  ];

  const contactItem = {
    label: t.nav.contact,
    href: `/${locale}#contact`,
    sectionId: "contact"
  };

  const isMoreActive = moreItems.some((item) => item.sectionId === activeSection);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Zero-lag scroll handler:
  // - Never auto-lights sections while scrolling past them.
  // - Lights up only when clicked, then turns off automatically when scrolled away.
  useEffect(() => {
    let rafId: number | null = null;
    let lastScrolled = false;

    const checkScroll = () => {
      rafId = null;
      const y = window.scrollY;
      const nextScrolled = y > 28;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (y < 80) {
        if (activeSectionRef.current !== "") {
          activeSectionRef.current = "";
          setActiveSection("");
        }
        return;
      }

      if (isProgrammaticScrollRef.current) return;

      const currentActive = activeSectionRef.current;
      if (currentActive) {
        const el = document.getElementById(currentActive);
        if (el) {
          const rect = el.getBoundingClientRect();
          const isOutOfView =
            rect.bottom < 80 || rect.top > window.innerHeight * 0.72;
          if (isOutOfView) {
            activeSectionRef.current = "";
            setActiveSection("");
          }
        } else {
          activeSectionRef.current = "";
          setActiveSection("");
        }
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(checkScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    checkScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (moreOpen) {
          setMoreOpen(false);
          moreTriggerRef.current?.focus();
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (
        moreOpen &&
        moreWrapperRef.current &&
        !moreWrapperRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    };

    const handlePopState = () => {
      setMobileMenuOpen(false);
      setMoreOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [mobileMenuOpen, moreOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      if (moreHoverTimerRef.current) clearTimeout(moreHoverTimerRef.current);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    setActiveSection(sectionId);
    activeSectionRef.current = sectionId;
    isProgrammaticScrollRef.current = true;
    setMobileMenuOpen(false);
    setMoreOpen(false);

    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 2000);

    if (isHome) {
      e.preventDefault();
      const el = document.getElementById(sectionId);
      if (el) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const yOffset = -84;
            const y = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset + yOffset);
            const dist = Math.abs(y - window.pageYOffset);
            const calculatedDuration = Math.min(
              2100,
              Math.max(850, Math.round(680 + Math.sqrt(dist) * 24))
            );
            smoothScrollTo(y, calculatedDuration);
            window.history.pushState(null, "", `#${sectionId}`);
            if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
            scrollTimeoutRef.current = setTimeout(() => {
              isProgrammaticScrollRef.current = false;
            }, calculatedDuration + 150);
          });
        });
      }
    }
  };

  const handleResetActive = () => {
    setActiveSection("");
    activeSectionRef.current = "";
    setMoreOpen(false);
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    isProgrammaticScrollRef.current = false;
  };

  const handleMoreMouseEnter = () => {
    if (moreHoverTimerRef.current) {
      clearTimeout(moreHoverTimerRef.current);
      moreHoverTimerRef.current = null;
    }
    setMoreOpen(true);
  };

  const handleMoreMouseLeave = () => {
    if (moreHoverTimerRef.current) clearTimeout(moreHoverTimerRef.current);
    moreHoverTimerRef.current = setTimeout(() => {
      setMoreOpen(false);
    }, 150);
  };

  const handleMoreBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!moreWrapperRef.current?.contains(e.relatedTarget as Node | null)) {
      setMoreOpen(false);
    }
  };

  const handleMoreMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const links = Array.from(
      moreMenuRef.current?.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]') || []
    );
    if (links.length === 0) return;
    const idx = links.indexOf(document.activeElement as HTMLAnchorElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      links[(idx + 1) % links.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      links[(idx - 1 + links.length) % links.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      links[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  const handleMoreTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setMoreOpen(true);
      requestAnimationFrame(() => {
        moreMenuRef.current?.querySelector<HTMLAnchorElement>('[role="menuitem"]')?.focus();
      });
    }
  };

  const isContactActive = activeSection === contactItem.sectionId;

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[48] pointer-events-none px-3 sm:px-5 pt-3 md:pt-4">
        <div className="w-full max-w-[1400px] mx-auto">
          {/* Wide Floating Glassmorphic Pill */}
          <div
            data-scrolled={scrolled ? "true" : "false"}
            className="floating-nav-pill pointer-events-auto relative w-full rounded-full px-4 sm:px-6 py-2 flex items-center justify-between gap-3"
          >
            {/* Brand Wordmark */}
            <div className="shrink-0">
              <Wordmark onClick={handleResetActive} />
            </div>

            {/* Right Group (Desktop): Navigation Links + Switchers */}
            <div className="hidden md:flex items-center gap-3 lg:gap-4">
              <nav
                className="flex items-center gap-1 font-mono text-xs"
                aria-label="Main Navigation"
              >
                {primaryItems.map((item) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <Link
                      key={item.sectionId}
                      href={item.href}
                      prefetch={false}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => handleLinkClick(e, item.sectionId)}
                      className={`px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] ${
                        isActive
                          ? "bg-[var(--accent-primary)]/14 border-[var(--accent-primary)]/30 text-[var(--text-primary)] font-semibold"
                          : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/70"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                {/* 3-Dots More Sections Popover */}
                <div
                  ref={moreWrapperRef}
                  onMouseEnter={handleMoreMouseEnter}
                  onMouseLeave={handleMoreMouseLeave}
                  onBlur={handleMoreBlur}
                  className="relative flex items-center"
                >
                  <button
                    ref={moreTriggerRef}
                    type="button"
                    onClick={() => setMoreOpen((prev) => !prev)}
                    onKeyDown={handleMoreTriggerKeyDown}
                    aria-haspopup="menu"
                    aria-expanded={moreOpen}
                    aria-controls="header-more-menu"
                    aria-label={moreTitle}
                    title={moreTitle}
                    className={`h-8 w-8 flex items-center justify-center rounded-full border transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] cursor-pointer ${
                      isMoreActive
                        ? "bg-[var(--accent-primary)]/14 border-[var(--accent-primary)]/30 text-[var(--accent-primary)]"
                        : moreOpen
                          ? "bg-[var(--bg-subtle)]/80 border-[var(--border-hover)] text-[var(--text-primary)]"
                          : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/70"
                    }`}
                  >
                    <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {moreOpen && (
                    <div className="absolute end-0 top-full pt-3 z-50 w-56">
                      <div
                        ref={moreMenuRef}
                        id="header-more-menu"
                        role="menu"
                        aria-label={moreTitle}
                        onKeyDown={handleMoreMenuKeyDown}
                        className="rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-surface)]/95 backdrop-blur-xl shadow-2xl p-2 space-y-0.5 animate-dropdown-in"
                      >
                        <div className="px-2.5 py-1.5 text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold select-none">
                          {moreTitle}
                        </div>
                        {moreItems.map((item) => {
                          const isItemActive = activeSection === item.sectionId;
                          return (
                            <Link
                              key={item.sectionId}
                              role="menuitem"
                              href={item.href}
                              prefetch={false}
                              aria-current={isItemActive ? "location" : undefined}
                              onClick={(e) => handleLinkClick(e, item.sectionId)}
                              className={`group flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs transition-colors focus:outline-none focus-visible:bg-[var(--bg-subtle)] focus-visible:ring-1 focus-visible:ring-[var(--accent-secondary)] ${
                                isItemActive
                                  ? "bg-[var(--accent-primary)]/14 text-[var(--text-primary)] font-semibold"
                                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                              }`}
                            >
                              <span className="truncate">{item.label}</span>
                              <ArrowRight
                                aria-hidden="true"
                                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                                  isItemActive ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"
                                }`}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Direct Contact Link (scrolls smoothly to #contact form) */}
                <Link
                  href={contactItem.href}
                  prefetch={false}
                  aria-current={isContactActive ? "location" : undefined}
                  onClick={(e) => handleLinkClick(e, contactItem.sectionId)}
                  className={`px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] ${
                    isContactActive
                      ? "bg-[var(--accent-primary)]/14 border-[var(--accent-primary)]/30 text-[var(--text-primary)] font-semibold"
                      : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/70"
                  }`}
                >
                  {contactItem.label}
                </Link>
              </nav>

              <span
                aria-hidden="true"
                className="h-4 w-px bg-[var(--border-subtle)] shrink-0"
              />

              <div className="flex items-center gap-1.5 shrink-0">
                <LocaleSwitcher />
                <ThemeToggle />
              </div>
            </div>

            {/* Mobile Compact Pill Controls */}
            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <LocaleSwitcher />
              <ThemeToggle />

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="min-w-[38px] min-h-[38px] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] transition-colors cursor-pointer"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              >
                {mobileMenuOpen ? (
                  <svg
                    aria-hidden="true"
                    className="w-4.5 h-4.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    className="w-4.5 h-4.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Backdrop & Drawer */}
      <div
        className={`fixed inset-0 z-[55] bg-black/65 transition-opacity duration-200 md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen ? true : undefined}
        className={`fixed inset-y-0 right-0 z-[60] w-[300px] max-w-[88vw] bg-[var(--bg-base)] border-l border-[var(--border-subtle)] shadow-2xl flex flex-col md:hidden transform transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] overscroll-contain ${
          mobileMenuOpen
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none"
        }`}
        role="dialog"
        aria-modal={mobileMenuOpen ? "true" : undefined}
        aria-label="Mobile Navigation"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/50">
          <span
            translate="no"
            className="font-mono text-xs text-[var(--accent-primary)] font-semibold tracking-wider uppercase flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" aria-hidden="true" />
            ~/navigation
          </span>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] rounded-full border border-[var(--border-subtle)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] transition-colors cursor-pointer"
            aria-label={t.nav.closeMenu}
          >
            <svg
              aria-hidden="true"
              className="w-4.5 h-4.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav
          data-lenis-prevent
          data-scroll-prevent
          onWheel={(e) => e.stopPropagation()}
          aria-label="Mobile Navigation Links"
          className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 flex flex-col gap-2 font-mono text-sm"
        >
          {[...primaryItems, contactItem].map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleLinkClick(e, item.sectionId)}
                className={`min-h-[46px] px-4 py-3 rounded-xl border transition-[color,background-color,border-color,box-shadow] duration-150 flex items-center justify-between ${
                  isActive
                    ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/12 text-[var(--text-primary)] font-semibold shadow-xs"
                    : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface)]"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs text-[var(--accent-primary)] font-mono" aria-hidden="true">
                  {isActive ? "●" : "→"}
                </span>
              </Link>
            );
          })}

          <div className="pt-4 mt-2 border-t border-[var(--border-subtle)]/70 flex flex-col gap-1.5">
            <span className="px-1 pb-1 text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
              {moreTitle}
            </span>
            {moreItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleLinkClick(e, item.sectionId)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg border text-xs transition-colors flex items-center justify-between ${
                    isActive
                      ? "border-[var(--accent-primary)]/45 bg-[var(--accent-primary)]/12 text-[var(--text-primary)] font-semibold"
                      : "border-transparent bg-[var(--bg-surface)]/50 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-subtle)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[11px] text-[var(--accent-primary)] font-mono" aria-hidden="true">
                    {isActive ? "●" : "→"}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="p-5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 flex flex-col gap-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            {MOBILE_SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.key}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="flex-1 min-h-[40px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--border-hover)] transition-colors flex items-center justify-center"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
          <div className="text-[var(--text-muted)] text-[11px] leading-relaxed pt-2 border-t border-[var(--border-subtle)]">
            <p className="font-semibold text-[var(--text-secondary)]">{siteConfig.fullName}</p>
            <p>{siteConfig.title} · {siteConfig.location}</p>
          </div>
        </div>
      </div>
    </>
  );
}
