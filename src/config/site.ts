export interface SocialLink {
  name: string;
  url: string;
  label: string;
  handle: string;
  isConfigured: boolean;
  icon: "github" | "telegram" | "instagram" | "email";
}

export interface SiteConfig {
  name: string;
  fullName: string;
  title: string;
  specialization: string;
  shortBio: string;
  longBio: string[];
  age: number;
  location: string;
  experienceYears: string; // "3 years" / "3+"
  projectsCount: string;   // "100+"
  clientsCount: string;    // "10+"
  url: string;
  isAvailableForWork: boolean;
  availabilityText: string;
  heroFocusTags: string[];
  terminal: {
    user: string;
    host: string;
    cwd: string;
    status: string;
  };
  social: {
    github: SocialLink;
    telegram: SocialLink;
    instagram: SocialLink;
    email: SocialLink;
  };
  approach: Array<{
    step: string;
    title: string;
    description: string;
  }>;
}

const CANONICAL_SITE_URL = "https://www.temur-malik.uz";

function resolveSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_SITE_URL)
    .trim()
    .replace(/\/+$/, "");

  if (
    raw === "https://temur-malik.uz" ||
    raw === "http://temur-malik.uz" ||
    raw === "http://www.temur-malik.uz"
  ) {
    return CANONICAL_SITE_URL;
  }

  return raw;
}

/**
 * Single source of truth for Temurmalik's profile, contact details, and site configuration.
 * All contact info is verified by the owner.
 */
export const siteConfig: SiteConfig = {
  name: "Temurmalik",
  fullName: "Temurmalik Abdullayev",
  title: "Full-Stack Developer",
  specialization: "Focused on Backend & AI Engineering",
  shortBio:
    "I'm Temurmalik Abdullayev, a Full-Stack Developer from Namangan, Uzbekistan focused on Backend Development, Node.js, AI Engineering, and modern web applications.",
  longBio: [
    "I specialize in architecting resilient backend systems, designing clean RESTful APIs, and building modern, responsive web applications for clients in Namangan, across Uzbekistan, and remotely. My engineering philosophy centers on simplicity, predictable data flows, and maintainable software that solves real user needs.",
    "Over the past 3 years, I have engineered full-stack architectures using Node.js, Express, PostgreSQL, and React/Next.js, while exploring practical artificial intelligence integrations including Google Gemini models and real-time Telegram bots.",
    "I believe in shipping production-ready code with disciplined error handling, typed safety, and verified functionality rather than over-engineering or vanity features."
  ],
  age: 17,
  location: "Namangan, Uzbekistan",
  experienceYears: "3+",
  projectsCount: "100+",
  clientsCount: "10+",
  url: resolveSiteUrl(),
  isAvailableForWork: true,
  availabilityText: "Available for select engineering contracts",
  heroFocusTags: ["Namangan, Uzbekistan", "Backend", "AI", "Web Engineering"],
  terminal: {
    user: "temurmalik",
    host: "portfolio",
    cwd: "~",
    status: "Building reliable software."
  },
  social: {
    github: {
      name: "GitHub",
      url: "https://github.com/AbdullayevTemurmalik",
      label: "github.com/AbdullayevTemurmalik",
      handle: "AbdullayevTemurmalik",
      isConfigured: true,
      icon: "github"
    },
    telegram: {
      name: "Telegram",
      url: "https://t.me/TM_Backdev",
      label: "@TM_Backdev",
      handle: "TM_Backdev",
      isConfigured: true,
      icon: "telegram"
    },
    instagram: {
      name: "Instagram",
      url: "https://instagram.com/temurmalik.ai",
      label: "@temurmalik.ai",
      handle: "temurmalik.ai",
      isConfigured: true,
      icon: "instagram"
    },
    email: {
      name: "Email",
      url: "",
      label: "",
      handle: "",
      isConfigured: false,
      icon: "email"
    }
  },
  approach: [
    {
      step: "01",
      title: "Understand the problem",
      description:
        "Every project begins with a clear assessment of user requirements, data contracts, and core constraints. No speculative code or premature abstractions."
    },
    {
      step: "02",
      title: "Build a reliable solution",
      description:
        "Engineered with clean separation of concerns, strong typing, robust error boundaries, secure auth, and scalable database schemas."
    },
    {
      step: "03",
      title: "Test, deploy and refine",
      description:
        "Automated builds, rigorous manual QA, reproducible environments on Vercel/Railway, and disciplined post-launch monitoring."
    }
  ]
};
