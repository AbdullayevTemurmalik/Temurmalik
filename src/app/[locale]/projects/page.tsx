import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { localizedProjects } from "@/data/localizedProjects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { siteConfig } from "@/config/site";
import { ArrowLeft } from "@/components/ui/Icons";
import { Locale, locales, isValidLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/translations";

// All routes are statically generated via generateStaticParams
export const instant = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface ProjectsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params
}: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) return {};

  const t = dictionaries[locale as Locale] || dictionaries.en;
  const baseUrl = siteConfig.url;
  const title = `${t.projects.allProjectsHeading} — ${siteConfig.name}`;
  const description = `${t.projects.allProjectsSubtitle} — ${siteConfig.fullName}: RunCode Web, Donik Coach AI, Al Harameen.`;

  const languageAlternates: Record<string, string> = {
    "x-default": `${baseUrl}/en/projects`
  };
  for (const loc of locales) {
    languageAlternates[loc] = `${baseUrl}/${loc}/projects`;
  }

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/${locale}/projects`,
      languages: languageAlternates
    },
    openGraph: {
      type: "website",
      url: `${baseUrl}/${locale}/projects`,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: "/images/og-image.png",
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/og-image.png"]
    }
  };
}

export default async function LocalizedProjectsPage({
  params
}: ProjectsPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale = locale as Locale;
  const t = dictionaries[typedLocale];
  const baseUrl = siteConfig.url;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t.projects.backHome,
        item: `${baseUrl}/${typedLocale}`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.nav.projects,
        item: `${baseUrl}/${typedLocale}/projects`
      }
    ]
  };

  return (
    <div className="pt-[15px] md:pt-[20px] lg:pt-[40px] pb-16 sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Container>
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] mb-8"
          aria-label="Breadcrumb"
        >
          <Link href={`/${typedLocale}`} className="hover:text-[var(--text-primary)] transition-colors">
            {t.projects.backHome}
          </Link>
          <span>/</span>
          <span className="text-[var(--accent-primary)]">{t.nav.projects}</span>
        </nav>

        <div className="pb-8 mb-10 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <SectionHeading
              as="h1"
              label={t.projects.label}
              title={t.projects.allProjectsHeading}
              subtitle={t.projects.allProjectsSubtitle}
              className="mb-0"
            />
          </div>

          <Link
            href={`/${typedLocale}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>{t.projects.backHome}</span>
          </Link>
        </div>

        <div className="space-y-12">
          {localizedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              locale={typedLocale}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
