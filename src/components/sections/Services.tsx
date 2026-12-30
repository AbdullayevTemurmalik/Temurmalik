"use client";

import React from "react";
import { StickyProjectStack } from "@/components/projects/StickyProjectStack";
import { useTranslation } from "@/i18n/context";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { servicesList, servicesCopyByLocale } from "@/data/services";

const SERVICE_TONES = [
  "sheet-mint",
  "sheet-sage",
  "sheet-stone",
  "sheet-blue",
  "sheet-slate",
  "sheet-mint",
  "sheet-stone",
  "sheet-blue"
] as const;

export function Services() {
  const { locale } = useTranslation();
  const copy = servicesCopyByLocale[locale] || servicesCopyByLocale.en;
  const langKey: "en" | "uz" | "ru" =
    locale === "uz" ? "uz" : locale === "ru" ? "ru" : "en";

  const headingText =
    langKey === "uz"
      ? "Nima qilib\nbera olaman"
      : langKey === "ru"
        ? "Что я могу\nсоздать"
        : "What I can\nbuild for you";

  const priceSuffix = langKey === "uz" ? "dan" : langKey === "ru" ? "от" : "from";
  const ctaLabel =
    langKey === "uz"
      ? "Loyihani muhokama qilish"
      : langKey === "ru"
        ? "Обсудить проект"
        : "Discuss a project";

  const handleSelectService = (title: string, price: string, message: string) => {
    window.dispatchEvent(
      new CustomEvent("select-service-inquiry", {
        detail: { service: `${title} (${price})`, message }
      })
    );

    const el = document.getElementById("contact");
    if (el) {
      const isFinePointer =
        typeof window !== "undefined" &&
        window.matchMedia("(pointer: fine) and (hover: hover)").matches;
      if (isFinePointer) {
        const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
        smoothScrollTo(y, 1300);
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.history.pushState(null, "", "#contact");
    }
  };

  return (
    <section
      id="services"
      className="pt-24 sm:pt-32 lg:pt-36 scroll-mt-20"
    >
      {/* Editorial Intro Header (like Screenshot 5) */}
      <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[1.03] whitespace-pre-line">
            {headingText}
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pb-2">
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-md leading-relaxed">
            {copy.pricingNote}
          </p>
        </div>
      </div>

      {/* Full-Width Tonal Sticky Stacking Service Sheets (like Screenshots 6–10) */}
      <div className="px-2 sm:px-3 lg:px-4">
        <StickyProjectStack variant="services">
          {servicesList.map((service, index) => {
            const toneClass = SERVICE_TONES[index % SERVICE_TONES.length];
            const serviceTitle = service.title[langKey];
            const formattedPrice =
              langKey === "ru"
                ? `${priceSuffix} ${service.price}`
                : `${service.price} ${priceSuffix}`;

            return (
              <article
                key={service.id}
                className={`relative rounded-[28px] sm:rounded-[36px] border stack-card-surface ${toneClass} min-h-[340px] sm:min-h-[460px] lg:min-h-[64svh] flex items-center [contain:paint]`}
              >
                <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left: Oversized Title + Clean Starting Price */}
                  <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                    <h3 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[1.03]">
                      {serviceTitle}
                    </h3>
                    <p className="font-mono text-2xl sm:text-3xl font-medium text-[var(--text-primary)]/90 tabular-nums">
                      {formattedPrice}
                    </p>
                  </div>

                  {/* Right: Spacious Editorial Copy + Tech + Delivery + Underlined Action */}
                  <div className="lg:col-span-6 space-y-6 lg:pt-1">
                    <p className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[var(--text-primary)] leading-[1.3] tracking-[-0.015em]">
                      {service.description[langKey]}
                    </p>

                    <div className="space-y-1.5 text-sm sm:text-base lg:text-lg text-[var(--text-secondary)]">
                      <p>{service.technologies.join(", ")}</p>
                      <p className="font-mono text-sm sm:text-base text-[var(--text-primary)]/80">
                        {service.delivery[langKey]}
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectService(
                            serviceTitle,
                            service.price,
                            service.telegramMessage[langKey]
                          )
                        }
                        className="text-base sm:text-lg font-semibold text-[var(--text-primary)] underline underline-offset-8 decoration-2 decoration-[var(--text-primary)]/70 hover:decoration-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                      >
                        {ctaLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </StickyProjectStack>
      </div>
    </section>
  );
}
