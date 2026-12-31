import { Locale } from "@/i18n/config";
import { siteConfig } from "@/config/site";

export interface ServiceItem {
  id: string;
  number: string;
  title: Record<"en" | "uz" | "ru", string>;
  price: string;
  delivery: Record<"en" | "uz" | "ru", string>;
  description: Record<"en" | "uz" | "ru", string>;
  deliverables: Record<"en" | "uz" | "ru", string[]>;
  technologies: string[];
  icon: "globe" | "smartphone" | "server" | "layout" | "code" | "bot" | "database";
  telegramMessage: Record<"en" | "uz" | "ru", string>;
}

export function buildTelegramInquiryUrl(message: string): string {
  return `${siteConfig.social.telegram.url}?text=${encodeURIComponent(message)}`;
}

const RAW_SERVICES_DESCENDING: ServiceItem[] = [
  {
    id: "full-website",
    number: "01",
    title: {
      uz: "To‘liq web-sayt",
      en: "Full Website",
      ru: "Полный веб-сайт"
    },
    price: "$899",
    delivery: {
      uz: "1–2 hafta",
      en: "1–2 weeks",
      ru: "1–2 недели"
    },
    description: {
      uz: "Interfeys, server, ma’lumotlar bazasi va serverga joylash. Hammasi bitta qo‘ldan.",
      en: "Interface, server, database and deployment — complete production web product end-to-end.",
      ru: "Интерфейс, сервер, база данных и деплой — готовый веб-продукт под ключ."
    },
    deliverables: {
      uz: [
        "Mobil, planshet va desktop uchun moslashuvchan interfeys",
        "Xavfsiz REST API, autentifikatsiya va PostgreSQL bazasi",
        "Tezkor yuklanish, SEO va production serverga joylash"
      ],
      en: [
        "Responsive UI across mobile, tablet, and desktop",
        "Secure REST API, auth, and PostgreSQL schema",
        "Performance optimization, SEO setup, and deployment"
      ],
      ru: [
        "Адаптивный интерфейс для всех устройств",
        "Надёжный REST API, авторизация и PostgreSQL",
        "Оптимизация скорости, SEO и публикация"
      ]
    },
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    icon: "globe",
    telegramMessage: {
      uz: "Assalomu alaykum, Temurmalik! To‘liq web-sayt ($899) xizmati bo‘yicha gaplashmoqchiman.",
      en: "Hello Temurmalik! I'd like to discuss the Full Website ($899) service.",
      ru: "Здравствуйте, Темурмалик! Хочу обсудить услугу «Полный веб-сайт» ($899)."
    }
  },
  {
    id: "mobile-application",
    number: "02",
    title: {
      uz: "Mobil ilova",
      en: "Mobile Application",
      ru: "Мобильное приложение"
    },
    price: "$799",
    delivery: {
      uz: "2–3 hafta",
      en: "2–3 weeks",
      ru: "2–3 недели"
    },
    description: {
      uz: "Android va iOS uchun bitta kod bazasi, toza arxitektura va backend API integratsiyasi.",
      en: "Android & iOS mobile app from a single codebase with clean architecture and reliable API integration.",
      ru: "Приложение для Android и iOS на единой кодовой базе с чистой архитектурой и интеграцией API."
    },
    deliverables: {
      uz: [
        "Android va iOS qurilmalarga mos ekranlar va ravon navigatsiya",
        "Backend API, autentifikatsiya va ma’lumotlar sinxronizatsiyasi",
        "Sinovdan o‘tkazilgan barqaror tuzilma"
      ],
      en: [
        "Screens and fluid navigation tailored for Android & iOS",
        "Backend API, auth, and real-time data syncing",
        "Tested and stable cross-platform build"
      ],
      ru: [
        "Экраны и плавная навигация для Android и iOS",
        "Интеграция с backend API и синхронизация данных",
        "Протестированная кроссплатформенная сборка"
      ]
    },
    technologies: ["Flutter", "Dart", "REST API", "Node.js", "PostgreSQL"],
    icon: "smartphone",
    telegramMessage: {
      uz: "Assalomu alaykum, Temurmalik! Mobil ilova — Android va iOS ($799) xizmati bo‘yicha gaplashmoqchiman.",
      en: "Hello Temurmalik! I'd like to discuss the Mobile Application — Android & iOS ($799) service.",
      ru: "Здравствуйте, Темурмалик! Хочу обсудить мобильное приложение Android и iOS ($799)."
    }
  },
  {
    id: "backend-api",
    number: "03",
    title: {
      uz: "Backend va API",
      en: "Backend & API",
      ru: "Backend и API"
    },
    price: "$699",
    delivery: {
      uz: "1–2 hafta",
      en: "1–2 weeks",
      ru: "1–2 недели"
    },
    description: {
      uz: "Node.js va Express’da ishonchli server, autentifikatsiya va xavfsiz REST API tizimi.",
      en: "Resilient server architecture in Node.js and Express with secure authentication and REST APIs.",
      ru: "Надёжный сервер на Node.js и Express: авторизация, валидация и безопасный REST API."
    },
    deliverables: {
      uz: [
        "Hujjatlashtirilgan endpointlar va qat’iy validatsiya",
        "JWT/sessiya xavfsizligi va xatolarni boshqarish",
        "PostgreSQL yoki MongoDB bilan barqaror bog‘lanish"
      ],
      en: [
        "Clean documented endpoints with strict input validation",
        "JWT/session authentication and structured error handling",
        "Reliable PostgreSQL or MongoDB integration"
      ],
      ru: [
        "Документированные эндпоинты и строгая валидация",
        "Безопасная авторизация (JWT/сессии) и обработка ошибок",
        "Стабильная работа с PostgreSQL или MongoDB"
      ]
    },
    technologies: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "REST API"],
    icon: "server",
    telegramMessage: {
      uz: "Assalomu alaykum, Temurmalik! Backend va API ($699) xizmati bo‘yicha gaplashmoqchiman.",
      en: "Hello Temurmalik! I'd like to discuss the Backend & API ($699) service.",
      ru: "Здравствуйте, Темурмалик! Хочу обсудить услугу Backend и API ($699)."
    }
  },
  {
    id: "telegram-web-app",
    number: "04",
    title: {
      uz: "Telegram Web App",
      en: "Telegram Web App",
      ru: "Telegram Web App"
    },
    price: "$599",
    delivery: {
      uz: "1–2 hafta",
      en: "1–2 weeks",
      ru: "1–2 недели"
    },
    description: {
      uz: "Telegram ichida ochiladigan, bot va serveringizga ulangan interaktiv Mini App ilova.",
      en: "Interactive Telegram Mini App opening right inside Telegram, connected to your bot and server.",
      ru: "Интерактивное Telegram Mini App внутри Telegram, связанное с вашим ботом и сервером."
    },
    deliverables: {
      uz: [
        "Telegram temasiga moslashgan mobil-birinchi interfeys",
        "Foydalanuvchini Telegram initData orqali tekshirish",
        "Bot hamda API bilan uzviy sinxron ishlash"
      ],
      en: [
        "Mobile-first Mini App matching Telegram theme & flow",
        "Verified Telegram user initData authentication",
        "Seamless integration with your bot and backend API"
      ],
      ru: [
        "Интерфейс mobile-first с поддержкой темы Telegram",
        "Проверка подлинности пользователя через initData",
        "Полная интеграция с ботом и backend API"
      ]
    },
    technologies: ["React", "TypeScript", "Telegram WebApp API", "Node.js", "Tailwind CSS"],
    icon: "layout",
    telegramMessage: {
      uz: "Assalomu alaykum, Temurmalik! Telegram Web App ($599) xizmati bo‘yicha gaplashmoqchiman.",
      en: "Hello Temurmalik! I'd like to discuss the Telegram Web App ($599) service.",
      ru: "Здравствуйте, Темурмалик! Хочу обсудить услугу Telegram Web App ($599)."
    }
  },
  {
    id: "frontend-ui-ux",
    number: "05",
    title: {
      uz: "Frontend va UI/UX dizayn",
      en: "Frontend & UI/UX Design",
      ru: "Frontend и UI/UX дизайн"
    },
    price: "$499",
    delivery: {
      uz: "5–7 kun",
      en: "5–7 days",
      ru: "5–7 дней"
    },
    description: {
      uz: "Zamonaviy UI/UX dizayn, tezkor va har qanday ekranga moslashuvchan frontend interfeyslar.",
      en: "Modern UI/UX design paired with fast, responsive, accessible frontend interfaces.",
      ru: "Современный UI/UX дизайн и быстрые адаптивные frontend-интерфейсы."
    },
    deliverables: {
      uz: [
        "Toza UI/UX iyerarxiya va qulay foydalanuvchi oqimi",
        "360px mobil ekranlardan katta monitorlargacha moslashuv",
        "Tungi/kunduzgi rejim va yengil silliq animatsiyalar"
      ],
      en: [
        "Clear UI/UX hierarchy and smooth user flows",
        "Responsive layout from 360px mobile to wide desktop",
        "Dark/light theme support & lightweight motion"
      ],
      ru: [
        "Понятная UI/UX-иерархия и удобные сценарии",
        "Адаптивность от 360px до больших мониторов",
        "Тёмная/светлая темы и лёгкие анимации"
      ]
    },
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "UI/UX"],
    icon: "code",
    telegramMessage: {
      uz: "Assalomu alaykum, Temurmalik! Frontend va UI/UX dizayn ($499) xizmati bo‘yicha gaplashmoqchiman.",
      en: "Hello Temurmalik! I'd like to discuss the Frontend & UI/UX Design ($499) service.",
      ru: "Здравствуйте, Темурмалик! Хочу обсудить Frontend и UI/UX дизайн ($499)."
    }
  },
  {
    id: "telegram-personal-agent",
    number: "06",
    title: {
      uz: "Telegram uchun shaxsiy agent",
      en: "Personal Telegram AI Agent",
      ru: "Личный AI-агент для Telegram"
    },
    price: "$399",
    delivery: {
      uz: "5–7 kun",
      en: "5–7 days",
      ru: "5–7 дней"
    },
    description: {
      uz: "Bot orqali boshqariladi: siz oflayn bo‘lganingizda kelgan chatlarda o‘rningizga aqlli va tabiiy javob beradi.",
      en: "Controlled via a dedicated bot: replies naturally in incoming chats on your behalf while you are offline.",
      ru: "Управляется через отдельного бота: автоматически и естественно отвечает во входящих чатах, пока вы офлайн."
    },
    deliverables: {
      uz: [
        "Oflayn bo‘lganingizda shaxsiy chatlarda avtomatik aqlli javoblar",
        "Bot orqali yoqish/o‘chirish, uslub va qoidalarni boshqarish",
        "Xavfsiz API kalitlar va muhim xabarlar haqida bildirishnoma"
      ],
      en: [
        "Smart auto-replies in incoming chats while you're offline",
        "Bot control panel to toggle, tune tone, and manage rules",
        "Secure configuration and alerts for important messages"
      ],
      ru: [
        "Умные автоответы во входящих чатах, когда вы офлайн",
        "Управление через бота: включение, стиль и правила ответов",
        "Безопасные настройки и уведомления о важных сообщениях"
      ]
    },
    technologies: ["Node.js", "TypeScript", "Telegram API", "Gemini AI", "Webhooks"],
    icon: "bot",
    telegramMessage: {
      uz: "Assalomu alaykum, Temurmalik! Telegram uchun shaxsiy agent ($399) xizmati bo‘yicha gaplashmoqchiman.",
      en: "Hello Temurmalik! I'd like to discuss the Personal Telegram AI Agent ($399) service.",
      ru: "Здравствуйте, Темурмалик! Хочу обсудить личного AI-агента для Telegram ($399)."
    }
  },
  {
    id: "database",
    number: "07",
    title: {
      uz: "Ma’lumotlar bazasi",
      en: "Database Architecture",
      ru: "База данных"
    },
    price: "$299",
    delivery: {
      uz: "1–2 hafta",
      en: "1–2 weeks",
      ru: "1–2 недели"
    },
    description: {
      uz: "Loyiha o‘sganda ham tez ishlaydigan sxema, indekslash, migratsiyalar va optimallashtirish.",
      en: "Fast, scalable schema design, indexing, migrations and query optimization that grows with your product.",
      ru: "Быстрая и масштабируемая архитектура БД: схемы, индексы, миграции и оптимизация запросов."
    },
    deliverables: {
      uz: [
        "Toza relyatsion yoki NoSQL sxema dizayni",
        "Tezkor so‘rovlar uchun indekslar va optimallashtirish",
        "Xavfsiz migratsiyalar va zaxira (backup) rejasi"
      ],
      en: [
        "Clean relational or NoSQL schema design",
        "Indexes and query tuning for fast production loads",
        "Safe migrations and structured backup strategy"
      ],
      ru: [
        "Чистая реляционная или NoSQL схема",
        "Индексы и оптимизация тяжёлых запросов",
        "Безопасные миграции и план резервного копирования"
      ]
    },
    technologies: ["PostgreSQL", "MongoDB", "Prisma ORM", "SQL", "Migrations"],
    icon: "database",
    telegramMessage: {
      uz: "Assalomu alaykum, Temurmalik! Ma’lumotlar bazasi ($299) xizmati bo‘yicha gaplashmoqchiman.",
      en: "Hello Temurmalik! I'd like to discuss the Database Architecture ($299) service.",
      ru: "Здравствуйте, Темурмалик! Хочу обсудить проектирование и оптимизацию базы данных ($299)."
    }
  },
  {
    id: "telegram-bot",
    number: "08",
    title: {
      uz: "Telegram bot",
      en: "Telegram Bot",
      ru: "Telegram-бот"
    },
    price: "$199",
    delivery: {
      uz: "3–7 kun",
      en: "3–7 days",
      ru: "3–7 дней"
    },
    description: {
      uz: "Admin panel, ma’lumotlar bazasi, API yoki AI avtomatlashtirishga ega ishonchli Telegram bot.",
      en: "Reliable Telegram bot with admin flows, database, external APIs, or AI automation.",
      ru: "Надёжный Telegram-бот с админ-логикой, базой данных, API или AI-автоматизацией."
    },
    deliverables: {
      uz: [
        "Qulay tugmalar, menyular va ko‘p bosqichli dialoglar",
        "Ma’lumotlar bazasi, CRM yoki AI model ulanishi",
        "24/7 barqaror ishlash uchun serverga joylash"
      ],
      en: [
        "Structured menus, keyboards, and stateful workflows",
        "Database, external API, or AI model integration",
        "Production deployment for continuous uptime"
      ],
      ru: [
        "Удобные меню, кнопки и многошаговые сценарии",
        "Подключение БД, внешних API или AI-моделей",
        "Развёртывание на сервере для работы 24/7"
      ]
    },
    technologies: ["Node.js", "TypeScript", "Telegram Bot API", "Webhooks", "Gemini AI"],
    icon: "bot",
    telegramMessage: {
      uz: "Assalomu alaykum, Temurmalik! Telegram bot ($199) xizmati bo‘yicha gaplashmoqchiman.",
      en: "Hello Temurmalik! I'd like to discuss the Telegram Bot ($199) service.",
      ru: "Здравствуйте, Темурмалик! Хочу обсудить разработку Telegram-бота ($199)."
    }
  }
];

export const servicesList: ServiceItem[] = [...RAW_SERVICES_DESCENDING]
  .reverse()
  .map((item, idx) => ({
    ...item,
    number: String(idx + 1).padStart(2, "0")
  }));

export interface ServicesSectionCopy {
  navLabel: string;
  label: string;
  heading: string;
  subtitle: string;
  deliveryLabel: string;
  startingFrom: string;
  deliverablesLabel: string;
  ctaLabel: string;
  pricingNote: string;
}

const DEFAULT_EN_COPY: ServicesSectionCopy = {
  navLabel: "Services",
  label: "Services",
  heading: "Services & starting prices.",
  subtitle: "Clear engineering scopes, realistic timelines, and direct collaboration from idea to launch.",
  deliveryLabel: "Delivery",
  startingFrom: "Starting at",
  deliverablesLabel: "What's included",
  ctaLabel: "Discuss project",
  pricingNote: "Narxlar boshlang‘ich. Yakuniy qiymat loyiha murakkabligi va talablariga qarab belgilanadi."
};

export const servicesCopyByLocale: Record<Locale, ServicesSectionCopy> = {
  uz: {
    navLabel: "Xizmatlar",
    label: "Xizmatlar",
    heading: "Xizmatlar va boshlang‘ich narxlar.",
    subtitle: "Aniq texnik ko‘lam, real muddatlar va g‘oyadan ishga tushirishgacha to‘g‘ridan-to‘g‘ri hamkorlik.",
    deliveryLabel: "Muddat",
    startingFrom: "Boshlang‘ich narx",
    deliverablesLabel: "Nimalar kiradi",
    ctaLabel: "Loyiha haqida gaplashish",
    pricingNote: "Narxlar boshlang‘ich. Yakuniy qiymat loyiha murakkabligi va talablariga qarab belgilanadi."
  },
  en: DEFAULT_EN_COPY,
  ru: {
    navLabel: "Услуги",
    label: "Услуги",
    heading: "Услуги и стартовые цены.",
    subtitle: "Понятный объём работ, реальные сроки и прямая работа от идеи до запуска.",
    deliveryLabel: "Срок",
    startingFrom: "От",
    deliverablesLabel: "Что входит",
    ctaLabel: "Обсудить проект",
    pricingNote: "Цены стартовые. Итоговая стоимость определяется сложностью и требованиями проекта."
  },
  zh: { ...DEFAULT_EN_COPY, navLabel: "服务", label: "服务" },
  es: { ...DEFAULT_EN_COPY, navLabel: "Servicios", label: "Servicios" },
  fr: { ...DEFAULT_EN_COPY, navLabel: "Services", label: "Services" },
  ja: { ...DEFAULT_EN_COPY, navLabel: "サービス", label: "サービス" },
  de: { ...DEFAULT_EN_COPY, navLabel: "Leistungen", label: "Leistungen" },
  it: { ...DEFAULT_EN_COPY, navLabel: "Servizi", label: "Servizi" },
  tr: { ...DEFAULT_EN_COPY, navLabel: "Hizmetler", label: "Hizmetler" },
  ar: { ...DEFAULT_EN_COPY, navLabel: "الخدمات", label: "الخدمات" }
};

export interface JourneyMilestone {
  step: string;
  tag: string;
  title: string;
  description: Record<"en" | "uz" | "ru", string>;
  technologies: string[];
  icon: "terminal" | "layout" | "server" | "sparkles" | "rocket";
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    step: "01",
    tag: "HELLO WORLD",
    title: "Hello World",
    description: {
      uz: "HTML va CSS — dasturlashdagi ilk qadamlarim. Oddiy sahifalar yaratib, brauzer qanday ishlashini o‘rgandim.",
      en: "HTML and CSS — my first steps into programming. Building simple pages and discovering how the web works.",
      ru: "HTML и CSS — первые шаги в программировании и создание первых простых страниц."
    },
    technologies: ["HTML", "CSS"],
    icon: "terminal"
  },
  {
    step: "02",
    tag: "FRONTEND DEVELOPMENT",
    title: "Frontend Development",
    description: {
      uz: "JavaScript, TypeScript, React va Next.js — zamonaviy, tezkor va qulay foydalanuvchi interfeyslarini yaratish.",
      en: "JavaScript, TypeScript, React and Next.js — crafting modern, fast, responsive user experiences.",
      ru: "JavaScript, TypeScript, React и Next.js — создание современных и быстрых интерфейсов."
    },
    technologies: ["JavaScript", "TypeScript", "React", "Next.js"],
    icon: "layout"
  },
  {
    step: "03",
    tag: "BACKEND ENGINEERING",
    title: "Backend Engineering",
    description: {
      uz: "Node.js, Express, PostgreSQL va MongoDB — ichki mexanizmlar, xavfsiz API-lar va kengayuvchan tizimlar qurish.",
      en: "Node.js, Express, PostgreSQL and MongoDB — designing reliable APIs, databases, and scalable server systems.",
      ru: "Node.js, Express, PostgreSQL и MongoDB — проектирование API и масштабируемых серверных систем."
    },
    technologies: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
    icon: "server"
  },
  {
    step: "04",
    tag: "MOBILE & AI",
    title: "Mobile & AI",
    description: {
      uz: "Flutter, Dart, Python va AI integratsiyalari — an'anaviy veb-dasturlashdan tashqariga chiqib, aqlli yechimlar yaratish.",
      en: "Flutter, Dart, Python and AI integrations — expanding beyond traditional web development into intelligent products.",
      ru: "Flutter, Dart, Python и AI-интеграции — выход за рамки классического веба к умным решениям."
    },
    technologies: ["Flutter", "Dart", "Python", "AI APIs"],
    icon: "sparkles"
  },
  {
    step: "05",
    tag: "TODAY",
    title: "Today",
    description: {
      uz: "Full-Stack Developer & AI Engineer — to‘liq raqamli mahsulotlar yaratish va real foydalanuvchi muammolarini hal qilish.",
      en: "Full-Stack Developer & AI Engineer — focused on building complete digital products and solving real problems.",
      ru: "Full-Stack Developer & AI Engineer — фокус на полноценных цифровых продуктах и решении реальных задач."
    },
    technologies: ["Full-Stack", "Backend", "Mobile", "AI Engineering"],
    icon: "rocket"
  }
];

export interface JourneyCopy {
  label: string;
  heading: string;
  subtitle: string;
  story: string[];
  closing: string;
}

export const journeyCopyByLocale: Record<"en" | "uz" | "ru", JourneyCopy> = {
  uz: {
    label: "Men haqimda",
    heading: "Hello World! dan katta loyihalargacha.",
    subtitle: "Har bir katta loyiha kichik bir qator koddan boshlanadi.",
    story: [
      "Men dasturlashni HTML'dagi oddiy Hello World! bilan boshlaganman. Dastlab oddiy sahifalar yaratish menga qiziq tuyulardi. Keyinchalik JavaScript, React va zamonaviy frontend texnologiyalarini o‘rgandim.",
      "Vaqt o‘tishi bilan faqat ko‘rinadigan interfeyslar yaratish bilan cheklanib qolishni istamadim. Loyihalarning ichki ishlash mexanizmlariga qiziqib, Node.js, Express, ma’lumotlar bazalari va API ishlab chiqishni chuqurroq o‘rgandim.",
      "Bugun Namanganda turib O‘zbekiston bo‘ylab va masofaviy buyurtmachilar uchun web-saytlar, mobil ilovalar, kengayuvchan backend tizimlari va AI yechimlarini yaratishga intilaman."
    ],
    closing:
      "Men uchun dasturlash — shunchaki kod yozish emas. Bu g‘oyalarni ishlaydigan, foydali va kengaytirish mumkin bo‘lgan mahsulotlarga aylantirish jarayoni."
  },
  en: {
    label: "About me",
    heading: "From Hello World! to real products.",
    subtitle: "Every ambitious product begins with a single line of code.",
    story: [
      "I started programming with a simple Hello World! in HTML. Building basic pages sparked my curiosity, leading me into JavaScript, React, and modern frontend engineering.",
      "Over time, I wanted to go deeper than visible interfaces. I studied how systems work under the hood — Node.js, Express, databases, and structured API architecture.",
      "Today, based in Namangan, Uzbekistan, I build scalable web platforms, mobile applications, resilient Node.js backend systems, and practical AI-powered products."
    ],
    closing:
      "To me, programming is not just writing code — it is the craft of turning ideas into working, useful, and scalable products."
  },
  ru: {
    label: "Обо мне",
    heading: "От Hello World! к большим продуктам.",
    subtitle: "Каждый крупный проект начинается с одной строки кода.",
    story: [
      "Я начал программировать с простого Hello World! в HTML. Сначала было интересно собирать простые страницы, затем я изучил JavaScript, React и современный фронтенд.",
      "Со временем мне захотелось понимать внутреннюю механику систем — я углубился в Node.js, Express, базы данных и проектирование API.",
      "Сегодня я работаю в Намангане и создаю веб-платформы, мобильные приложения, серверные системы на Node.js и практичные AI-решения для клиентов из Узбекистана и удалённо."
    ],
    closing:
      "Для меня программирование — это не просто код, а процесс превращения идей в работающие, полезные и масштабируемые продукты."
  }
};

export interface ExtraUiCopy {
  heroDiscussCta: string;
  heroDiscussMsg: string;
  processLabel: string;
  processHeading: string;
  processSubtitle: string;
  processSteps: Array<{ step: string; title: string; description: string }>;
  contactPrimaryBtn: string;
  contactPrimaryMsg: string;
}

const DEFAULT_EXTRA_EN: ExtraUiCopy = {
  heroDiscussCta: "Discuss a project",
  heroDiscussMsg: "Hello Temurmalik! I'd like to discuss a project with you.",
  processLabel: "Work Process",
  processHeading: "How we build together.",
  processSubtitle: "Four connected stages from the first conversation to a production launch.",
  processSteps: [
    {
      step: "01",
      title: "Suhbat",
      description: "Discuss goals, requirements, budget and realistic deadlines before any code is written."
    },
    {
      step: "02",
      title: "Rejalashtirish va dizayn",
      description: "Define architecture, user flows, interface hierarchy and core milestones."
    },
    {
      step: "03",
      title: "Dasturlash",
      description: "Build frontend, backend, database schemas and required integrations cleanly."
    },
    {
      step: "04",
      title: "Sinov va ishga tushirish",
      description: "Test thoroughly, optimize performance and launch reliably into production."
    }
  ],
  contactPrimaryBtn: "Message on Telegram",
  contactPrimaryMsg: "Hello Temurmalik! I have an idea and would like to build it together."
};

export const extraUiCopyByLocale: Record<Locale, ExtraUiCopy> = {
  uz: {
    heroDiscussCta: "Loyihani muhokama qilish",
    heroDiscussMsg: "Assalomu alaykum, Temurmalik! Yangi loyihani muhokama qilmoqchiman.",
    processLabel: "Ish jarayoni",
    processHeading: "Loyihani qanday yaratamiz.",
    processSubtitle: "Ilk suhbatdan boshlab ishlaydigan production mahsulotgacha bo‘lgan to‘rtta aniq bosqich.",
    processSteps: [
      {
        step: "01",
        title: "Suhbat",
        description: "Talablar, maqsad, byudjet va muddatlarni boshlanishidayoq aniq kelishib olamiz."
      },
      {
        step: "02",
        title: "Rejalashtirish va dizayn",
        description: "Arxitektura, foydalanuvchi oqimi va interfeys tuzilmasini rejalashtiramiz."
      },
      {
        step: "03",
        title: "Dasturlash",
        description: "Frontend, backend, ma'lumotlar bazasi va kerakli integratsiyalarni yaratamiz."
      },
      {
        step: "04",
        title: "Sinov va ishga tushirish",
        description: "Sinovdan o‘tkazamiz, tezlikni optimallashtiramiz va mahsulotni ishga tushiramiz."
      }
    ],
    contactPrimaryBtn: "Telegramda yozish",
    contactPrimaryMsg: "Assalomu alaykum, Temurmalik! Yangi g‘oyam bor, uni birga muhokama qilmoqchiman."
  },
  en: DEFAULT_EXTRA_EN,
  ru: {
    heroDiscussCta: "Обсудить проект",
    heroDiscussMsg: "Здравствуйте, Темурмалик! Хочу обсудить с вами новый проект.",
    processLabel: "Процесс работы",
    processHeading: "Как мы создаём продукт.",
    processSubtitle: "Четыре понятных этапа — от первого разговора до стабильного запуска.",
    processSteps: [
      {
        step: "01",
        title: "Обсуждение",
        description: "Разбираем цели, требования, бюджет и реальные сроки до начала работы."
      },
      {
        step: "02",
        title: "Планирование и дизайн",
        description: "Определяем архитектуру, пользовательские сценарии и структуру интерфейса."
      },
      {
        step: "03",
        title: "Разработка",
        description: "Создаём фронтенд, бэкенд, базу данных и необходимые интеграции."
      },
      {
        step: "04",
        title: "Тестирование и запуск",
        description: "Тестируем, оптимизируем производительность и запускаем продукт в продакшн."
      }
    ],
    contactPrimaryBtn: "Написать в Telegram",
    contactPrimaryMsg: "Здравствуйте, Темурмалик! У меня есть идея, хочу обсудить разработку."
  },
  zh: DEFAULT_EXTRA_EN,
  es: DEFAULT_EXTRA_EN,
  fr: DEFAULT_EXTRA_EN,
  ja: DEFAULT_EXTRA_EN,
  de: DEFAULT_EXTRA_EN,
  it: DEFAULT_EXTRA_EN,
  tr: DEFAULT_EXTRA_EN,
  ar: DEFAULT_EXTRA_EN
};
