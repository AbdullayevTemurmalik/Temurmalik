import { Locale } from "@/i18n/config";

export type CertificateCategory = "ai" | "engineering";

export interface CertificateTranslation {
  title: string;
  track: string;
  description: string;
  issuedDisplay: string;
}

export interface CertificateItem {
  id: string;
  number: string;
  category: CertificateCategory;
  issuer: string;
  issuerShort: string;
  credentialId: string;
  shortCredentialId: string;
  issuedIso: string;
  verifyUrl: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  accent: "highlight" | "primary" | "secondary";
  skills: string[];
  translations: Record<Locale, CertificateTranslation>;
}

export const certificates: CertificateItem[] = [
  {
    id: "claude-code-in-action",
    number: "01",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "4d4efbf565bd91ec6c6659b5af26dea6",
    shortCredentialId: "4d4efbf5...af26dea6",
    issuedIso: "2026-12-11",
    verifyUrl: "https://academy.claude.com/verify/4d4efbf565bd91ec6c6659b5af26dea6",
    imageSrc: "/images/certificates/claude-code-in-action.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "primary",
    skills: ["Claude Code", "Hooks & MCP", "Subagents", "Production Workflows"],
    translations: {
      en: {
        title: "Claude Code in Action",
        track: "Applied Agentic Systems",
        description:
          "Advanced hands-on badge certifying real-world agentic engineering with Claude Code, including MCP integrations, custom hooks, subagent orchestration, and Git workflows.",
        issuedDisplay: "Dec 11, 2026"
      },
      uz: {
        title: "Claude Code in Action",
        track: "Amaliy Agentli Tizimlar",
        description:
          "Claude Code bilan real loyihalarda MCP integratsiyasi, maxsus hooklar, subagent orkestratsiyasi va Git jarayonlarini boshqarish bo'yicha amaliy sertifikat.",
        issuedDisplay: "11-dek, 2026"
      },
      ru: {
        title: "Claude Code in Action",
        track: "Прикладные агентные системы",
        description:
          "Практический сертификат по применению Claude Code в реальных проектах: интеграции MCP, хуки, оркестрация субагентов и автоматизация Git-процессов.",
        issuedDisplay: "11 дек, 2026"
      },
      zh: {
        title: "Claude Code in Action",
        track: "智能体实战工程",
        description:
          "认证掌握基于 Claude Code 的实战开发体系，涵盖 MCP 集成、自定义 Hooks、子智能体编排与 Git 工程自动化工作流。",
        issuedDisplay: "2026年12月11日"
      },
      es: {
        title: "Claude Code in Action",
        track: "Sistemas Agénticos Aplicados",
        description:
          "Insignia práctica que certifica ingeniería real con Claude Code, incluyendo integraciones MCP, hooks personalizados, subagentes y flujos con Git.",
        issuedDisplay: "11 dic 2026"
      },
      fr: {
        title: "Claude Code in Action",
        track: "Systèmes Agentiques Appliqués",
        description:
          "Badge pratique validant l'ingénierie avancée avec Claude Code : intégrations MCP, hooks personnalisés, orchestration de sous-agents et workflows Git.",
        issuedDisplay: "11 déc. 2026"
      },
      ja: {
        title: "Claude Code in Action",
        track: "実践エージェント開発",
        description:
          "Claude Code による MCP 連携、カスタムフック、サブエージェント協調、Git 自動化ワークフローの実践力を証明する認定バッジ。",
        issuedDisplay: "2026年12月11日"
      },
      de: {
        title: "Claude Code in Action",
        track: "Angewandte Agenten-Systeme",
        description:
          "Praxiszertifikat für fortgeschrittenes Engineering mit Claude Code, einschließlich MCP-Integrationen, Hooks, Subagenten-Orchestrierung und Git-Workflows.",
        issuedDisplay: "11. Dez. 2026"
      },
      it: {
        title: "Claude Code in Action",
        track: "Sistemi Agentici Applicati",
        description:
          "Badge pratico sull'ingegneria applicata con Claude Code, incluse integrazioni MCP, hook personalizzati, orchestrazione di subagenti e flussi Git.",
        issuedDisplay: "11 dic 2026"
      },
      tr: {
        title: "Claude Code in Action",
        track: "Uygulamalı Ajan Sistemleri",
        description:
          "Claude Code ile MCP entegrasyonları, özel hooklar, alt ajan orkestrasyonu ve Git iş akışlarını kapsayan ileri seviye uygulamalı başarı sertifikası.",
        issuedDisplay: "11 Ara 2026"
      },
      ar: {
        title: "Claude Code in Action",
        track: "أنظمة الوكلاء التطبيقية",
        description:
          "شارة عملية معتمدة في الهندسة الواقعية باستخدام Claude Code، وتشمل تكاملات MCP والخطافات المخصصة وتنسيق الوكلاء الفرعيين وسير عمل Git.",
        issuedDisplay: "11 ديسمبر 2026"
      }
    }
  },
  {
    id: "claude-code-101",
    number: "02",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "4fc27f7c7324840520877cb0beee1f85",
    shortCredentialId: "4fc27f7c...beee1f85",
    issuedIso: "2026-12-11",
    verifyUrl: "https://academy.claude.com/verify/4fc27f7c7324840520877cb0beee1f85",
    imageSrc: "/images/certificates/claude-code-101.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "highlight",
    skills: ["Claude Code", "Agentic Workflows", "Terminal Engineering", "AI Tooling"],
    translations: {
      en: {
        title: "Claude Code 101",
        track: "AI Coding Workflows",
        description:
          "Verified completion badge covering agentic coding workflows, repository navigation, automated refactoring, and CLI-first engineering with Claude Code.",
        issuedDisplay: "Dec 11, 2026"
      },
      uz: {
        title: "Claude Code 101",
        track: "AI Dasturlash Jarayonlari",
        description:
          "Claude Code yordamida agentli dasturlash, kod bazasida tezkor ishlash, avtomatlashtirilgan refaktoring va CLI muhandislik amaliyotlari bo'yicha rasmiy sertifikat.",
        issuedDisplay: "11-dek, 2026"
      },
      ru: {
        title: "Claude Code 101",
        track: "AI-инженерия кода",
        description:
          "Официальный сертификат по агентным сценариям разработки, навигации по репозиториям, рефакторингу и CLI-инженерии с помощью Claude Code.",
        issuedDisplay: "11 дек, 2026"
      },
      zh: {
        title: "Claude Code 101",
        track: "AI 编程工作流",
        description:
          "认证掌握基于 Claude Code 的智能体编程工作流、代码库导航、自动化重构及命令行工程实践。",
        issuedDisplay: "2026年12月11日"
      },
      es: {
        title: "Claude Code 101",
        track: "Flujos de Trabajo IA",
        description:
          "Insignia verificada sobre flujos de programación agéntica, navegación de repositorios, refactorización automatizada e ingeniería en CLI con Claude Code.",
        issuedDisplay: "11 dic 2026"
      },
      fr: {
        title: "Claude Code 101",
        track: "Workflows de Code IA",
        description:
          "Badge vérifié couvrant les workflows de programmation agentique, la navigation de dépôts, le refactoring automatisé et l'ingénierie CLI avec Claude Code.",
        issuedDisplay: "11 déc. 2026"
      },
      ja: {
        title: "Claude Code 101",
        track: "AI コーディングワークフロー",
        description:
          "Claude Code を用いたエージェント開発ワークフロー、コードベース探索、自動リファクタリングおよび CLI エンジニアリングの修了認定バッジ。",
        issuedDisplay: "2026年12月11日"
      },
      de: {
        title: "Claude Code 101",
        track: "KI-Coding-Workflows",
        description:
          "Verifiziertes Zertifikat für agentische Entwicklungsabläufe, Repository-Navigation, automatisiertes Refactoring und CLI-Engineering mit Claude Code.",
        issuedDisplay: "11. Dez. 2026"
      },
      it: {
        title: "Claude Code 101",
        track: "Workflow di Coding IA",
        description:
          "Badge verificato su flussi di sviluppo agentico, navigazione di repository, refactoring automatizzato e ingegneria CLI con Claude Code.",
        issuedDisplay: "11 dic 2026"
      },
      tr: {
        title: "Claude Code 101",
        track: "Yapay Zeka Kodlama Akışları",
        description:
          "Claude Code ile ajan tabanlı kodlama, depo yönetimi, otomatik yeniden düzenleme ve CLI mühendisliği konularında doğrulanmış başarı sertifikası.",
        issuedDisplay: "11 Ara 2026"
      },
      ar: {
        title: "Claude Code 101",
        track: "مسارات البرمجة بالذكاء الاصطناعي",
        description:
          "شارة إتمام معتمدة تغطي مسارات البرمجة الوكيلة، استكشاف المستودعات، إعادة الهيكلة المؤتمتة، وهندسة سطر الأوامر باستخدام Claude Code.",
        issuedDisplay: "11 ديسمبر 2026"
      }
    }
  },
  {
    id: "claude-101",
    number: "03",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "c50f99407e382d8ded47098eaed53434",
    shortCredentialId: "c50f9940...eaed53434",
    issuedIso: "2026-12-11",
    verifyUrl: "https://academy.claude.com/verify/c50f99407e382d8ded47098eaed53434",
    imageSrc: "/images/certificates/claude-101.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "highlight",
    skills: ["Claude AI", "Prompt Engineering", "Applied AI", "Context Design"],
    translations: {
      en: {
        title: "Claude 101",
        track: "AI Foundations & Prompting",
        description:
          "Official Anthropic Claude Academy credential validating core fluency in structured prompting, context management, and practical AI integration patterns.",
        issuedDisplay: "Dec 11, 2026"
      },
      uz: {
        title: "Claude 101",
        track: "AI Asoslari va Prompting",
        description:
          "Anthropic Claude Academy tomonidan berilgan tizimli prompting, kontekst boshqaruvi va amaliy AI integratsiya ko'nikmalarini tasdiqlovchi rasmiy sertifikat.",
        issuedDisplay: "11-dek, 2026"
      },
      ru: {
        title: "Claude 101",
        track: "Основы AI и промптинг",
        description:
          "Официальный сертификат Anthropic Claude Academy, подтверждающий владение структурированным промптингом, управлением контекстом и практической интеграцией ИИ.",
        issuedDisplay: "11 дек, 2026"
      },
      zh: {
        title: "Claude 101",
        track: "AI 基础与提示词工程",
        description:
          "Anthropic Claude Academy 官方认证，涵盖结构化提示词设计、上下文管理及实用 AI 集成模式。",
        issuedDisplay: "2026年12月11日"
      },
      es: {
        title: "Claude 101",
        track: "Fundamentos de IA y Prompting",
        description:
          "Credencial oficial de Anthropic Claude Academy que valida el dominio en prompting estructurado, gestión de contexto e integración práctica de IA.",
        issuedDisplay: "11 dic 2026"
      },
      fr: {
        title: "Claude 101",
        track: "Fondamentaux IA & Prompting",
        description:
          "Certification officielle d'Anthropic Claude Academy validant le prompting structuré, la gestion de contexte et l'intégration pratique de l'IA.",
        issuedDisplay: "11 déc. 2026"
      },
      ja: {
        title: "Claude 101",
        track: "AI 基礎・プロンプト設計",
        description:
          "構造化プロンプト設計、コンテキスト管理、実践的な AI 連携パターンを修得したことを証明する Anthropic Claude Academy 公式認定。",
        issuedDisplay: "2026年12月11日"
      },
      de: {
        title: "Claude 101",
        track: "KI-Grundlagen & Prompting",
        description:
          "Offizielles Zertifikat der Anthropic Claude Academy für strukturiertes Prompting, Kontextmanagement und praxisnahe KI-Integration.",
        issuedDisplay: "11. Dez. 2026"
      },
      it: {
        title: "Claude 101",
        track: "Fondamenti IA e Prompting",
        description:
          "Credenziale ufficiale Anthropic Claude Academy che attesta competenze in prompting strutturato, gestione del contesto e integrazione pratica dell'IA.",
        issuedDisplay: "11 dic 2026"
      },
      tr: {
        title: "Claude 101",
        track: "YZ Temelleri ve Prompt Mühendisliği",
        description:
          "Anthropic Claude Academy tarafından verilen yapılandırılmış prompt tasarımı, bağlam yönetimi ve pratik yapay zeka entegrasyonu yetkinlik sertifikası.",
        issuedDisplay: "11 Ara 2026"
      },
      ar: {
        title: "Claude 101",
        track: "أساسيات الذكاء الاصطناعي والـ Prompting",
        description:
          "شهادة رسمية من Anthropic Claude Academy توثق إتقان هندسة الأوامر المهيكلة، إدارة السياق، وتكامل الذكاء الاصطناعي العملي.",
        issuedDisplay: "11 ديسمبر 2026"
      }
    }
  },
  {
    id: "algoritm-backend",
    number: "04",
    category: "engineering",
    issuer: "Algoritm Ta'lim · Algoritm Edu",
    issuerShort: "Algoritm Edu",
    credentialId: "No: 30602103",
    shortCredentialId: "No: 30602103",
    issuedIso: "2026-06-16",
    verifyUrl: "https://algoritmedu.uz/certificate",
    imageSrc: "/images/certificates/algoritm-backend.png",
    imageWidth: 1684,
    imageHeight: 1190,
    accent: "primary",
    skills: ["Node.js", "Express.js", "PostgreSQL", "REST API"],
    translations: {
      en: {
        title: "Web Development — Back End",
        track: "Server & Database Architecture",
        description:
          "Successfully completed the Back End Web Development track at Algoritm Ta'lim, covering server-side architecture, relational databases, authentication, and RESTful API engineering.",
        issuedDisplay: "Jun 16, 2026"
      },
      uz: {
        title: "Web Dasturlash — Back End",
        track: "Server va Ma'lumotlar Bazasi",
        description:
          "Algoritm Ta'lim markazining «Web Dasturlash — Back End» kursini muvaffaqiyatli tamomlaganlik sertifikati: server arxitekturasi, ma'lumotlar bazalari, avtorizatsiya va REST API.",
        issuedDisplay: "16-iyun, 2026"
      },
      ru: {
        title: "Веб-разработка — Back End",
        track: "Серверная архитектура и БД",
        description:
          "Сертификат об успешном окончании курса «Web Dasturlash — Back End» в Algoritm Ta'lim: серверная логика, реляционные БД, аутентификация и проектирование REST API.",
        issuedDisplay: "16 июн, 2026"
      },
      zh: {
        title: "Web 开发 — 后端工程",
        track: "服务端与数据库架构",
        description:
          "圆满完成 Algoritm Ta'lim「Web Development - Back End」课程，涵盖服务端架构、关系型数据库、身份认证及 RESTful API 开发。",
        issuedDisplay: "2026年6月16日"
      },
      es: {
        title: "Desarrollo Web — Back End",
        track: "Arquitectura de Servidores y BD",
        description:
          "Certificado por completar el programa Web Development — Back End en Algoritm Ta'lim: arquitectura del lado del servidor, bases de datos relacionales, autenticación y APIs REST.",
        issuedDisplay: "16 jun 2026"
      },
      fr: {
        title: "Développement Web — Back End",
        track: "Architecture Serveur & Bases de Données",
        description:
          "Certificat de réussite du cursus Web Development — Back End à Algoritm Ta'lim : architecture serveur, bases relationnelles, authentification et API REST.",
        issuedDisplay: "16 juin 2026"
      },
      ja: {
        title: "Web 開発 — バックエンド",
        track: "サーバー＆データベース設計",
        description:
          "Algoritm Ta'lim のバックエンド開発コース修了証明書。サーバー設計、リレーショナルデータベース、認証基盤、RESTful API 開発を修得。",
        issuedDisplay: "2026年6月16日"
      },
      de: {
        title: "Webentwicklung — Back End",
        track: "Server- & Datenbankarchitektur",
        description:
          "Erfolgreicher Abschluss des Kurses Web Development — Back End bei Algoritm Ta'lim: Serverarchitektur, relationale Datenbanken, Authentifizierung und REST-APIs.",
        issuedDisplay: "16. Juni 2026"
      },
      it: {
        title: "Sviluppo Web — Back End",
        track: "Architettura Server e Database",
        description:
          "Certificato di completamento del percorso Web Development — Back End presso Algoritm Ta'lim: architettura server, database relazionali, autenticazione e API REST.",
        issuedDisplay: "16 giu 2026"
      },
      tr: {
        title: "Web Geliştirme — Back End",
        track: "Sunucu ve Veritabanı Mimarisi",
        description:
          "Algoritm Ta'lim bünyesindeki Web Development — Back End programını başarıyla tamamlama sertifikası: sunucu mimarisi, veritabanları, kimlik doğrulama ve REST API.",
        issuedDisplay: "16 Haz 2026"
      },
      ar: {
        title: "تطوير الويب — Back End",
        track: "هندسة الخوادم وقواعد البيانات",
        description:
          "شهادة إتمام مسار تطوير الويب الخلفي بنجاح في Algoritm Ta'lim، وتشمل معمارية الخوادم، قواعد البيانات العلائقية، المصادقة، وبناء واجهات REST API.",
        issuedDisplay: "16 يونيو 2026"
      }
    }
  },
  {
    id: "algoritm-frontend",
    number: "05",
    category: "engineering",
    issuer: "Algoritm Ta'lim · Algoritm Edu",
    issuerShort: "Algoritm Edu",
    credentialId: "No: 48179334",
    shortCredentialId: "No: 48179334",
    issuedIso: "2026-03-21",
    verifyUrl: "https://algoritmedu.uz/certificate",
    imageSrc: "/images/certificates/algoritm-frontend.png",
    imageWidth: 1684,
    imageHeight: 1190,
    accent: "secondary",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    translations: {
      en: {
        title: "Web Development — Front End",
        track: "Modern UI & Interactive Web",
        description:
          "Successfully completed the Front End Web Development track at Algoritm Ta'lim, focused on semantic markup, responsive layout engineering, and modern JavaScript interfaces.",
        issuedDisplay: "Mar 21, 2026"
      },
      uz: {
        title: "Web Dasturlash — Front End",
        track: "Zamonaviy UI va Interaktiv Veb",
        description:
          "Algoritm Ta'lim markazining «Web Dasturlash — Front End» kursini muvaffaqiyatli tamomlaganlik sertifikati: semantik HTML/CSS, moslashuvchan dizayn va zamonaviy JavaScript interfeyslari.",
        issuedDisplay: "21-mar, 2026"
      },
      ru: {
        title: "Веб-разработка — Front End",
        track: "Современный UI и интерфейсы",
        description:
          "Сертификат об успешном окончании курса «Web Dasturlash — Front End» в Algoritm Ta'lim: семантическая вёрстка, адаптивный дизайн и современные интерфейсы на JavaScript.",
        issuedDisplay: "21 мар, 2026"
      },
      zh: {
        title: "Web 开发 — 前端工程",
        track: "现代界面与交互开发",
        description:
          "圆满完成 Algoritm Ta'lim「Web Development - Front End」课程，专注语义化结构、响应式布局工程与现代 JavaScript 交互界面。",
        issuedDisplay: "2026年3月21日"
      },
      es: {
        title: "Desarrollo Web — Front End",
        track: "UI Moderna y Web Interactiva",
        description:
          "Certificado por completar el programa Web Development — Front End en Algoritm Ta'lim: marcado semántico, diseño adaptable e interfaces modernas con JavaScript.",
        issuedDisplay: "21 mar 2026"
      },
      fr: {
        title: "Développement Web — Front End",
        track: "UI Moderne & Web Interactif",
        description:
          "Certificat de réussite du cursus Web Development — Front End à Algoritm Ta'lim : balisage sémantique, design responsive et interfaces JavaScript modernes.",
        issuedDisplay: "21 mars 2026"
      },
      ja: {
        title: "Web 開発 — フロントエンド",
        track: "モダン UI ＆ インタラクティブ Web",
        description:
          "Algoritm Ta'lim のフロントエンド開発コース修了証明書。セマンティックマークアップ、レスポンシブ設計、モダン JavaScript UI 開発を修得。",
        issuedDisplay: "2026年3月21日"
      },
      de: {
        title: "Webentwicklung — Front End",
        track: "Moderne UI & Interaktives Web",
        description:
          "Erfolgreicher Abschluss des Kurses Web Development — Front End bei Algoritm Ta'lim: semantisches Markup, responsives Layout und moderne JavaScript-Oberflächen.",
        issuedDisplay: "21. März 2026"
      },
      it: {
        title: "Sviluppo Web — Front End",
        track: "UI Moderna e Web Interattivo",
        description:
          "Certificato di completamento del percorso Web Development — Front End presso Algoritm Ta'lim: markup semantico, layout responsive e interfacce JavaScript moderne.",
        issuedDisplay: "21 mar 2026"
      },
      tr: {
        title: "Web Geliştirme — Front End",
        track: "Modern Arayüz ve Etkileşimli Web",
        description:
          "Algoritm Ta'lim bünyesindeki Web Development — Front End programını başarıyla tamamlama sertifikası: semantik yapı, duyarlı tasarım ve modern JavaScript arayüzleri.",
        issuedDisplay: "21 Mar 2026"
      },
      ar: {
        title: "تطوير الويب — Front End",
        track: "واجهات المستخدم الحديثة والويب التفاعلي",
        description:
          "شهادة إتمام مسار تطوير الواجهات الأمامية بنجاح في Algoritm Ta'lim، مع التركيز على البنية الدلالية، التصميم المتجاوب لجميع الشاشات، وواجهات JavaScript الحديثة.",
        issuedDisplay: "21 مارس 2026"
      }
    }
  }
];
