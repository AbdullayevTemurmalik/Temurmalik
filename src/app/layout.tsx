import type { Metadata, Viewport } from "next";
import { Onest, Rubik, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { defaultLocale } from "@/i18n/config";

const onest = Onest({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-onest",
  display: "swap"
});

const rubik = Rubik({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-rubik",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#050507" }
  ],
  width: "device-width",
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`
  },
  description: `${siteConfig.fullName} — ${siteConfig.title}, ${siteConfig.specialization}. Building reliable backend systems, web applications, and AI integrations in ${siteConfig.location}.`,
  authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  keywords: [
    "Temurmalik",
    "Temurmalik Abdullayev",
    "Dasturchi Namangan",
    "Namangan dasturchi",
    "Namanganda sayt yasash",
    "Sayt yaratish xizmati Namangan",
    "Full-Stack Developer Uzbekistan",
    "Backend Developer Uzbekistan",
    "Node.js Developer Uzbekistan",
    "AI Engineer Uzbekistan",
    "Web Developer Namangan",
    "Node.js",
    "Express.js",
    "TypeScript",
    "React",
    "Next.js",
    "PostgreSQL"
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: `${siteConfig.fullName} — ${siteConfig.title}, ${siteConfig.specialization}. 3 years of building reliable software.`,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.title}`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: `${siteConfig.fullName} — ${siteConfig.title}, ${siteConfig.specialization}.`,
    images: ["/images/og-image.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ]
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      }
    : undefined
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured JSON-LD Data for Person and WebSite
  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.fullName,
    alternateName: siteConfig.name,
    jobTitle: siteConfig.title,
    description: siteConfig.shortBio,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/og-image.png`,
    sameAs: [
      siteConfig.social.github.url,
      siteConfig.social.telegram.url,
      siteConfig.social.instagram.url
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Namangan",
      addressRegion: "Namangan",
      addressCountry: "UZ"
    },
    homeLocation: {
      "@type": "Place",
      name: "Namangan, Uzbekistan"
    },
    knowsLanguage: ["uz", "en", "ru"],
    knowsAbout: [
      "Backend Development",
      "Backend Architecture",
      "API Development",
      "Full-Stack Web Development",
      "Artificial Intelligence Engineering",
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "React",
      "Next.js",
      "Telegram Bot API",
      "Flutter"
    ]
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: `${siteConfig.name} Portfolio`,
    alternateName: `${siteConfig.fullName} — Full-Stack Developer`,
    url: siteConfig.url,
    inLanguage: ["uz", "en", "ru"],
    author: { "@id": `${siteConfig.url}/#person` },
    publisher: { "@id": `${siteConfig.url}/#person` },
    description: `${siteConfig.fullName} — Full-Stack Developer, Backend & AI Engineer based in Namangan, Uzbekistan.`
  };

  return (
    <html
      lang={defaultLocale}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${onest.variable} ${rubik.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-seen');}}catch(e){}`
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--bg-base)] text-[var(--text-primary)] min-h-screen flex flex-col selection:bg-[var(--accent-primary)]/20 selection:text-[var(--text-primary)] max-w-full overflow-x-clip">
        {/* Skip to Content for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--bg-surface)] border border-[var(--accent-secondary)] text-[var(--accent-secondary)] font-mono text-sm rounded shadow-lg"
        >
          Skip to main content
        </a>

        {children}
      </body>
    </html>
  );
}
