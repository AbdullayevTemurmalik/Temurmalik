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
    id: "algoritm-backend",
    number: "01",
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
    id: "claude-code-in-action",
    number: "02",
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
    id: "algoritm-frontend",
    number: "03",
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
  },
  {
    id: "claude-code-101",
    number: "04",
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
    id: "intro-mcp",
    number: "05",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "103aca5ea27b7c724b6ec61152ef242f",
    shortCredentialId: "103aca5e...152ef242f",
    issuedIso: "2026-12-12",
    verifyUrl: "https://academy.claude.com/verify/103aca5ea27b7c724b6ec61152ef242f",
    imageSrc: "/images/certificates/intro-mcp.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "primary",
    skills: ["Model Context Protocol", "MCP Servers", "Tool Integrations", "AI Context"],
    translations: {
      en: {
        title: "Introduction to Model Context Protocol",
        track: "MCP & Tool Architecture",
        description:
          "Official Anthropic Claude Academy credential validating mastery of Model Context Protocol (MCP) servers, structured tool definitions, and standardized AI-to-system integrations.",
        issuedDisplay: "Dec 12, 2026"
      },
      uz: {
        title: "Introduction to Model Context Protocol",
        track: "MCP va Tool Arxitekturasi",
        description:
          "Anthropic Claude Academy tomonidan berilgan Model Context Protocol (MCP) serverlari, vosita (tool) integratsiyalari va AI tizimlararo standart ulanishlar bo'yicha rasmiy sertifikat.",
        issuedDisplay: "12-dek, 2026"
      },
      ru: {
        title: "Introduction to Model Context Protocol",
        track: "Архитектура MCP и инструментов",
        description:
          "Официальный сертификат Anthropic Claude Academy по Model Context Protocol (MCP): построение MCP-серверов, описание инструментов и стандартизированная интеграция ИИ.",
        issuedDisplay: "12 дек, 2026"
      },
      zh: {
        title: "Introduction to Model Context Protocol",
        track: "MCP 与工具架构",
        description:
          "Anthropic Claude Academy 官方认证，涵盖模型上下文协议（MCP）服务器构建、结构化工具定义以及标准化 AI 系统集成。",
        issuedDisplay: "2026年12月12日"
      },
      es: {
        title: "Introduction to Model Context Protocol",
        track: "Arquitectura MCP y Herramientas",
        description:
          "Credencial oficial de Anthropic Claude Academy que valida el dominio de servidores Model Context Protocol (MCP), definición de herramientas e integraciones estándar de IA.",
        issuedDisplay: "12 dic 2026"
      },
      fr: {
        title: "Introduction to Model Context Protocol",
        track: "Architecture MCP & Outils",
        description:
          "Certification officielle d'Anthropic Claude Academy validant la conception de serveurs Model Context Protocol (MCP), les outils structurés et les intégrations IA standardisées.",
        issuedDisplay: "12 déc. 2026"
      },
      ja: {
        title: "Introduction to Model Context Protocol",
        track: "MCP ＆ ツール設計",
        description:
          "Model Context Protocol（MCP）サーバー構築、構造化ツール定義、標準化された AI システム連携の修得を証明する Anthropic Claude Academy 公式認定。",
        issuedDisplay: "2026年12月12日"
      },
      de: {
        title: "Introduction to Model Context Protocol",
        track: "MCP- & Tool-Architektur",
        description:
          "Offizielles Zertifikat der Anthropic Claude Academy für Model Context Protocol (MCP) Server, strukturierte Tool-Definitionen und standardisierte KI-Integrationen.",
        issuedDisplay: "12. Dez. 2026"
      },
      it: {
        title: "Introduction to Model Context Protocol",
        track: "Architettura MCP e Strumenti",
        description:
          "Credenziale ufficiale Anthropic Claude Academy dedicata a server Model Context Protocol (MCP), definizione strutturata di tool e integrazioni AI standardizzate.",
        issuedDisplay: "12 dic 2026"
      },
      tr: {
        title: "Introduction to Model Context Protocol",
        track: "MCP ve Araç Mimarisi",
        description:
          "Anthropic Claude Academy tarafından verilen Model Context Protocol (MCP) sunucuları, yapılandırılmış araç tanımları ve standart yapay zeka entegrasyonu sertifikası.",
        issuedDisplay: "12 Ara 2026"
      },
      ar: {
        title: "Introduction to Model Context Protocol",
        track: "معمارية MCP والأدوات",
        description:
          "شهادة رسمية من Anthropic Claude Academy توثق إتقان خوادم Model Context Protocol (MCP)، تعريف الأدوات المهيكلة، وتكاملات الذكاء الاصطناعي القياسية.",
        issuedDisplay: "12 ديسمبر 2026"
      }
    }
  },
  {
    id: "claude-101",
    number: "06",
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
    id: "intro-claude-tag",
    number: "07",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "2d3a21bc9b3c508e5fc6090e296f8d22",
    shortCredentialId: "2d3a21bc...96f8d22",
    issuedIso: "2026-12-12",
    verifyUrl: "https://academy.claude.com/verify/2d3a21bc9b3c508e5fc6090e296f8d22",
    imageSrc: "/images/certificates/intro-claude-tag.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "secondary",
    skills: ["Claude Tag", "Structured XML", "Prompt Markup", "AI Workflows"],
    translations: {
      en: {
        title: "Introduction to Claude Tag",
        track: "Structured AI Workflows",
        description:
          "Completed Anthropic Claude Academy training on Claude Tag workflows, structured markup patterns, and clean collaborative AI interaction practices.",
        issuedDisplay: "Dec 12, 2026"
      },
      uz: {
        title: "Introduction to Claude Tag",
        track: "Tuzilmali AI Jarayonlari",
        description:
          "Anthropic Claude Academy dasturi bo'yicha Claude Tag mexanizmlari, tuzilmali belgilash va jamoaviy AI jarayonlarini boshqarish bo'yicha rasmiy sertifikat.",
        issuedDisplay: "12-dek, 2026"
      },
      ru: {
        title: "Introduction to Claude Tag",
        track: "Структурированные AI-процессы",
        description:
          "Сертификат Anthropic Claude Academy по работе с Claude Tag, структурированной разметкой и выстраиванию эффективных рабочих процессов с ИИ.",
        issuedDisplay: "12 дек, 2026"
      },
      zh: {
        title: "Introduction to Claude Tag",
        track: "结构化 AI 工作流",
        description:
          "完成 Anthropic Claude Academy「Claude Tag」课程认证，掌握结构化标签体系与高效的 AI 协作工作流。",
        issuedDisplay: "2026年12月12日"
      },
      es: {
        title: "Introduction to Claude Tag",
        track: "Flujos Estructurados de IA",
        description:
          "Certificación de Anthropic Claude Academy sobre flujos con Claude Tag, patrones de marcado estructurado y prácticas colaborativas con IA.",
        issuedDisplay: "12 dic 2026"
      },
      fr: {
        title: "Introduction to Claude Tag",
        track: "Workflows IA Structurés",
        description:
          "Formation certifiée Anthropic Claude Academy dédiée à Claude Tag, aux schémas de balisage structuré et aux workflows collaboratifs avec l'IA.",
        issuedDisplay: "12 déc. 2026"
      },
      ja: {
        title: "Introduction to Claude Tag",
        track: "構造化 AI ワークフロー",
        description:
          "Anthropic Claude Academy による Claude Tag、構造化マークアップ設計、協調型 AI ワークフロー実践コース修了認定。",
        issuedDisplay: "2026年12月12日"
      },
      de: {
        title: "Introduction to Claude Tag",
        track: "Strukturierte KI-Workflows",
        description:
          "Zertifiziertes Training der Anthropic Claude Academy zu Claude Tag, strukturierter Auszeichnung und kollaborativen KI-Arbeitsabläufen.",
        issuedDisplay: "12. Dez. 2026"
      },
      it: {
        title: "Introduction to Claude Tag",
        track: "Workflow IA Strutturati",
        description:
          "Certificazione Anthropic Claude Academy dedicata a Claude Tag, pattern di markup strutturato e flussi di lavoro collaborativi con l'IA.",
        issuedDisplay: "12 dic 2026"
      },
      tr: {
        title: "Introduction to Claude Tag",
        track: "Yapılandırılmış YZ Akışları",
        description:
          "Anthropic Claude Academy bünyesinde Claude Tag iş akışları, yapılandırılmış etiketleme ve iş birliğine dayalı yapay zeka pratikleri sertifikası.",
        issuedDisplay: "12 Ara 2026"
      },
      ar: {
        title: "Introduction to Claude Tag",
        track: "مسارات الذكاء الاصطناعي المهيكلة",
        description:
          "شهادة تدريبية من Anthropic Claude Academy حول آليات Claude Tag، أنماط الترميز المهيكلة، وممارسات العمل التعاوني مع الذكاء الاصطناعي.",
        issuedDisplay: "12 ديسمبر 2026"
      }
    }
  },
  {
    id: "claude-platform-101",
    number: "08",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "34cfa0acf8788af6ae146f3aebb9f87e",
    shortCredentialId: "34cfa0ac...aebb9f87e",
    issuedIso: "2026-12-12",
    verifyUrl: "https://academy.claude.com/verify/34cfa0acf8788af6ae146f3aebb9f87e",
    imageSrc: "/images/certificates/claude-platform-101.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "highlight",
    skills: ["Anthropic API", "Tool Use", "Streaming & SDK", "AI Production"],
    translations: {
      en: {
        title: "Claude Platform 101",
        track: "Anthropic Developer Platform",
        description:
          "Verified developer credential covering the Anthropic Messages API, structured tool use, streaming responses, evaluation workflows, and production platform engineering.",
        issuedDisplay: "Dec 12, 2026"
      },
      uz: {
        title: "Claude Platform 101",
        track: "Anthropic Dasturchi Platformasi",
        description:
          "Anthropic Messages API, tool calling, streaming javoblar va Claude Platform bazasida production AI ilovalar qurish bo'yicha tasdiqlangan rasmiy sertifikat.",
        issuedDisplay: "12-dek, 2026"
      },
      ru: {
        title: "Claude Platform 101",
        track: "Платформа разработчика Anthropic",
        description:
          "Официальный сертификат разработчика по Anthropic Messages API, вызову инструментов, стримингу ответов и созданию production-решений на платформе Claude.",
        issuedDisplay: "12 дек, 2026"
      },
      zh: {
        title: "Claude Platform 101",
        track: "Anthropic 开发者平台",
        description:
          "认证掌握 Anthropic Messages API、工具调用、流式响应与基于 Claude 平台的生产级 AI 应用开发能力。",
        issuedDisplay: "2026年12月12日"
      },
      es: {
        title: "Claude Platform 101",
        track: "Plataforma de Desarrollo Anthropic",
        description:
          "Credencial verificada para desarrolladores sobre la API de Anthropic, uso de herramientas, respuestas en streaming e ingeniería AI en producción.",
        issuedDisplay: "12 dic 2026"
      },
      fr: {
        title: "Claude Platform 101",
        track: "Plateforme Développeur Anthropic",
        description:
          "Certification développeur validant la maîtrise de l'API Messages d'Anthropic, de l'appel d'outils, du streaming et du déploiement IA en production.",
        issuedDisplay: "12 déc. 2026"
      },
      ja: {
        title: "Claude Platform 101",
        track: "Anthropic 開発者プラットフォーム",
        description:
          "Anthropic Messages API、ツール呼び出し、ストリーミング応答、および本番 AI システム構築の実践力を証明する認定バッジ。",
        issuedDisplay: "2026年12月12日"
      },
      de: {
        title: "Claude Platform 101",
        track: "Anthropic Entwicklerplattform",
        description:
          "Verifiziertes Entwicklerzertifikat für die Anthropic Messages API, Tool-Use, Streaming-Antworten und produktive KI-Plattform-Architektur.",
        issuedDisplay: "12. Dez. 2026"
      },
      it: {
        title: "Claude Platform 101",
        track: "Piattaforma Sviluppatori Anthropic",
        description:
          "Credenziale per sviluppatori dedicata ad Anthropic Messages API, tool use, streaming delle risposte e ingegneria AI in produzione.",
        issuedDisplay: "12 dic 2026"
      },
      tr: {
        title: "Claude Platform 101",
        track: "Anthropic Geliştirici Platformu",
        description:
          "Anthropic Messages API, araç kullanımı, akış yanıtları ve Claude Platform üzerinde prodüksiyon yapay zeka geliştirme yetkinlik sertifikası.",
        issuedDisplay: "12 Ara 2026"
      },
      ar: {
        title: "Claude Platform 101",
        track: "منصة مطوري Anthropic",
        description:
          "شهادة مطور معتمدة تغطي واجهة Anthropic Messages API، استدعاء الأدوات، البث المباشر للردود، وهندسة تطبيقات الذكاء الاصطناعي الإنتاجية.",
        issuedDisplay: "12 ديسمبر 2026"
      }
    }
  },
  {
    id: "mcp-advanced-topics",
    number: "09",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "750055a246acb18e908b80512ced458e",
    shortCredentialId: "750055a2...12ced458e",
    issuedIso: "2026-12-13",
    verifyUrl: "https://academy.claude.com/verify/750055a246acb18e908b80512ced458e",
    imageSrc: "/images/certificates/mcp-advanced-topics.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "primary",
    skills: ["Advanced MCP", "Sampling & Roots", "Transports & Auth", "AI Systems"],
    translations: {
      en: {
        title: "Model Context Protocol: Advanced Topics",
        track: "Advanced MCP Engineering",
        description:
          "Official Anthropic Claude Academy credential covering advanced Model Context Protocol patterns, sampling, roots, transport security, and scalable MCP server design.",
        issuedDisplay: "Dec 13, 2026"
      },
      uz: {
        title: "Model Context Protocol: Advanced topics",
        track: "Murakkab MCP Muhandisligi",
        description:
          "Anthropic Claude Academy tomonidan berilgan MCP sampling, roots, transport xavfsizligi va kengaytiriladigan MCP server arxitekturasi bo'yicha rasmiy sertifikat.",
        issuedDisplay: "13-dek, 2026"
      },
      ru: {
        title: "Model Context Protocol: Advanced topics",
        track: "Продвинутая инженерия MCP",
        description:
          "Официальный сертификат Anthropic Claude Academy по продвинутым возможностям Model Context Protocol: sampling, roots, безопасность транспортов и масштабируемые MCP-серверы.",
        issuedDisplay: "13 дек, 2026"
      },
      zh: {
        title: "Model Context Protocol: Advanced topics",
        track: "MCP 进阶工程",
        description:
          "Anthropic Claude Academy 官方认证，深入涵盖 Model Context Protocol（MCP）的采样机制、Roots、传输安全与可扩展服务端架构。",
        issuedDisplay: "2026年12月13日"
      },
      es: {
        title: "Model Context Protocol: Advanced topics",
        track: "Ingeniería MCP Avanzada",
        description:
          "Credencial oficial de Anthropic Claude Academy sobre patrones avanzados de Model Context Protocol (MCP), muestreo, raíces, seguridad de transporte y servidores escalables.",
        issuedDisplay: "13 dic 2026"
      },
      fr: {
        title: "Model Context Protocol: Advanced topics",
        track: "Ingénierie MCP Avancée",
        description:
          "Certification officielle d'Anthropic Claude Academy couvrant les patterns avancés du Model Context Protocol (MCP), l'échantillonnage, les racines et la sécurité des transports.",
        issuedDisplay: "13 déc. 2026"
      },
      ja: {
        title: "Model Context Protocol: Advanced topics",
        track: "MCP 応用エンジニアリング",
        description:
          "Model Context Protocol（MCP）の高度な設計パターン、サンプリング、Roots、トランスポートセキュリティ、拡張性あるサーバー構築を証明する認定バッジ。",
        issuedDisplay: "2026年12月13日"
      },
      de: {
        title: "Model Context Protocol: Advanced topics",
        track: "Fortgeschrittenes MCP-Engineering",
        description:
          "Offizielles Zertifikat der Anthropic Claude Academy zu fortgeschrittenen MCP-Mustern, Sampling, Roots, Transportsicherheit und skalierbarer Serverarchitektur.",
        issuedDisplay: "13. Dez. 2026"
      },
      it: {
        title: "Model Context Protocol: Advanced topics",
        track: "Ingegneria MCP Avanzata",
        description:
          "Credenziale ufficiale Anthropic Claude Academy dedicata ai pattern avanzati di Model Context Protocol (MCP), sampling, roots e sicurezza dei trasporti.",
        issuedDisplay: "13 dic 2026"
      },
      tr: {
        title: "Model Context Protocol: Advanced topics",
        track: "İleri Düzey MCP Mühendisliği",
        description:
          "Anthropic Claude Academy tarafından verilen ileri düzey Model Context Protocol (MCP) desenleri, örnekleme, kök dizinler ve aktarım güvenliği sertifikası.",
        issuedDisplay: "13 Ara 2026"
      },
      ar: {
        title: "Model Context Protocol: Advanced topics",
        track: "هندسة MCP المتقدمة",
        description:
          "شهادة رسمية من Anthropic Claude Academy تغطي الأنماط المتقدمة لبروتوكول Model Context Protocol (MCP)، وأمن النقل، وبناء خوادم قابلة للتوسع.",
        issuedDisplay: "13 ديسمبر 2026"
      }
    }
  },
  {
    id: "deploying-claude-enterprise",
    number: "10",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "bf5beba5f6b3c3457f52803af003229a",
    shortCredentialId: "bf5beba5...f003229a",
    issuedIso: "2026-12-13",
    verifyUrl: "https://academy.claude.com/verify/bf5beba5f6b3c3457f52803af003229a",
    imageSrc: "/images/certificates/deploying-claude-enterprise.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "secondary",
    skills: ["Claude Enterprise", "AI Rollout Strategy", "Governance & Security", "Enterprise AI"],
    translations: {
      en: {
        title: "Deploying Claude Enterprise with Confidence",
        track: "Enterprise AI Rollout & Governance",
        description:
          "Completed Anthropic Claude Academy certification on deploying Claude Enterprise securely at scale, covering rollout governance, access controls, adoption strategy, and team enablement.",
        issuedDisplay: "Dec 13, 2026"
      },
      uz: {
        title: "Deploying Claude Enterprise with confidence",
        track: "Korporativ AI Joriylash Strategiyasi",
        description:
          "Anthropic Claude Academy dasturi bo'yicha Claude Enterprise tizimini tashkilotlarda xavfsiz joriy etish, boshqaruv qarorlari va jamoaviy integratsiya bo'yicha rasmiy sertifikat.",
        issuedDisplay: "13-dek, 2026"
      },
      ru: {
        title: "Deploying Claude Enterprise with confidence",
        track: "Внедрение корпоративного ИИ",
        description:
          "Официальный сертификат Anthropic Claude Academy по стратегическому развёртыванию Claude Enterprise в компаниях: управление доступом, безопасность и масштабирование команд.",
        issuedDisplay: "13 дек, 2026"
      },
      zh: {
        title: "Deploying Claude Enterprise with confidence",
        track: "企业级 AI 部署与治理",
        description:
          "完成 Anthropic Claude Academy「Claude Enterprise 企业级部署」认证，涵盖安全治理、权限体系、推广策略与团队赋能关键决策。",
        issuedDisplay: "2026年12月13日"
      },
      es: {
        title: "Deploying Claude Enterprise with confidence",
        track: "Despliegue y Gobernanza Empresarial",
        description:
          "Certificación de Anthropic Claude Academy sobre despliegue seguro de Claude Enterprise a escala, gobernanza, control de acceso y adopción organizacional.",
        issuedDisplay: "13 dic 2026"
      },
      fr: {
        title: "Deploying Claude Enterprise with confidence",
        track: "Déploiement IA en Entreprise",
        description:
          "Certification Anthropic Claude Academy dédiée au déploiement sécurisé de Claude Enterprise à grande échelle, incluant gouvernance, sécurité et adoption des équipes.",
        issuedDisplay: "13 déc. 2026"
      },
      ja: {
        title: "Deploying Claude Enterprise with confidence",
        track: "エンタープライズ AI 導入戦略",
        description:
          "Claude Enterprise の安全な全社導入に向けたガバナンス設計、アクセス制御、段階的ロールアウト戦略の習得を証明する Anthropic Claude Academy 公式認定。",
        issuedDisplay: "2026年12月13日"
      },
      de: {
        title: "Deploying Claude Enterprise with confidence",
        track: "Enterprise KI-Rollout & Governance",
        description:
          "Zertifizierung der Anthropic Claude Academy für die sichere Einführung von Claude Enterprise im Unternehmen inklusive Governance, Zugriffskontrolle und Rollout-Strategie.",
        issuedDisplay: "13. Dez. 2026"
      },
      it: {
        title: "Deploying Claude Enterprise with confidence",
        track: "Rollout e Governance AI Enterprise",
        description:
          "Certificazione Anthropic Claude Academy dedicata al deployment sicuro di Claude Enterprise su scala aziendale, tra governance, sicurezza e adozione dei team.",
        issuedDisplay: "13 dic 2026"
      },
      tr: {
        title: "Deploying Claude Enterprise with confidence",
        track: "Kurumsal YZ Yaygınlaştırma ve Yönetişim",
        description:
          "Anthropic Claude Academy bünyesinde Claude Enterprise kurumsal kurulumu, güvenlik yönetişimi, erişim kontrolü ve ekip benimseme stratejileri sertifikası.",
        issuedDisplay: "13 Ara 2026"
      },
      ar: {
        title: "Deploying Claude Enterprise with confidence",
        track: "نشر وحوكمة الذكاء الاصطناعي للمؤسسات",
        description:
          "شهادة من Anthropic Claude Academy حول النشر الآمن لنظام Claude Enterprise على مستوى المؤسسات، بما يشمل الحوكمة، ضوابط الوصول، واستراتيجية التبني.",
        issuedDisplay: "13 ديسمبر 2026"
      }
    }
  },
  {
    id: "intro-claude-cowork",
    number: "11",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "585f488e58555b336532ddfb0327bdfd",
    shortCredentialId: "585f488e...0327bdfd",
    issuedIso: "2026-12-13",
    verifyUrl: "https://academy.claude.com/verify/585f488e58555b336532ddfb0327bdfd",
    imageSrc: "/images/certificates/intro-claude-cowork.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "highlight",
    skills: ["Claude Cowork", "Agentic Collaboration", "Workspace Automation", "AI Productivity"],
    translations: {
      en: {
        title: "Introduction to Claude Cowork",
        track: "AI Collaborative Workspaces",
        description:
          "Verified Anthropic Claude Academy badge demonstrating proficiency in Claude Cowork for autonomous task execution, file-aware collaboration, and structured workflow delivery.",
        issuedDisplay: "Dec 13, 2026"
      },
      uz: {
        title: "Introduction to Claude Cowork",
        track: "AI Hamkorlik Muhitlari",
        description:
          "Anthropic Claude Academy tomonidan berilgan Claude Cowork orqali avtonom vazifalar bajarish, fayllar bilan ishlash va tezkor jarayonlarni boshqarish bo'yicha rasmiy sertifikat.",
        issuedDisplay: "13-dek, 2026"
      },
      ru: {
        title: "Introduction to Claude Cowork",
        track: "Совместная работа с ИИ",
        description:
          "Официальный сертификат Anthropic Claude Academy по использованию Claude Cowork для автономного выполнения задач, работы с файлами и автоматизации процессов.",
        issuedDisplay: "13 дек, 2026"
      },
      zh: {
        title: "Introduction to Claude Cowork",
        track: "AI 协同工作空间",
        description:
          "Anthropic Claude Academy 官方认证，掌握借助 Claude Cowork 实现自主任务执行、文件协同与结构化工作流交付。",
        issuedDisplay: "2026年12月13日"
      },
      es: {
        title: "Introduction to Claude Cowork",
        track: "Espacios Colaborativos con IA",
        description:
          "Insignia verificada de Anthropic Claude Academy que acredita el uso de Claude Cowork para ejecución autónoma de tareas, colaboración con archivos y flujos estructurados.",
        issuedDisplay: "13 dic 2026"
      },
      fr: {
        title: "Introduction to Claude Cowork",
        track: "Espaces Collaboratifs IA",
        description:
          "Badge vérifié d'Anthropic Claude Academy validant l'usage de Claude Cowork pour l'exécution autonome de tâches, la gestion de fichiers et les workflows structurés.",
        issuedDisplay: "13 déc. 2026"
      },
      ja: {
        title: "Introduction to Claude Cowork",
        track: "AI 協働ワークスペース",
        description:
          "Claude Cowork を活用した自律的タスク実行、ファイル連携、効率的な業務ワークフロー構築の習得を証明する Anthropic Claude Academy 公式認定。",
        issuedDisplay: "2026年12月13日"
      },
      de: {
        title: "Introduction to Claude Cowork",
        track: "Kollaborative KI-Arbeitsbereiche",
        description:
          "Verifiziertes Zertifikat der Anthropic Claude Academy für den Einsatz von Claude Cowork bei autonomer Aufgabenausführung und strukturierter Workflow-Automation.",
        issuedDisplay: "13. Dez. 2026"
      },
      it: {
        title: "Introduction to Claude Cowork",
        track: "Spazi di Lavoro Collaborativi IA",
        description:
          "Badge verificato Anthropic Claude Academy sull'uso di Claude Cowork per esecuzione autonoma di attività, collaborazione su file e flussi strutturati.",
        issuedDisplay: "13 dic 2026"
      },
      tr: {
        title: "Introduction to Claude Cowork",
        track: "Yapay Zeka İş Birliği Alanları",
        description:
          "Anthropic Claude Academy tarafından verilen Claude Cowork ile otonom görev yürütme, dosya tabanlı iş birliği ve yapılandırılmış iş akışı sertifikası.",
        issuedDisplay: "13 Ara 2026"
      },
      ar: {
        title: "Introduction to Claude Cowork",
        track: "مساحات العمل التعاونية بالذكاء الاصطناعي",
        description:
          "شارة معتمدة من Anthropic Claude Academy توثق استخدام Claude Cowork لتنفيذ المهام بشكل ذاتي، والتعامل مع الملفات، وتنظيم سير العمل.",
        issuedDisplay: "13 ديسمبر 2026"
      }
    }
  },
  {
    id: "build-an-mcp-server",
    number: "12",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "970743ed29aa8c405d601bcb2f9a9a53",
    shortCredentialId: "970743ed...2f9a9a53",
    issuedIso: "2026-12-23",
    verifyUrl: "https://academy.claude.com/verify/970743ed29aa8c405d601bcb2f9a9a53",
    imageSrc: "/images/certificates/build-an-mcp-server.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "primary",
    skills: ["MCP Server", "Tools & Resources", "Protocol Engineering", "Claude SDK"],
    translations: {
      en: {
        title: "Build an MCP Server",
        track: "MCP Implementation Engineering",
        description:
          "Official Anthropic Claude Academy credential certifying hands-on implementation of production Model Context Protocol servers, custom tool schemas, and resource handlers.",
        issuedDisplay: "Dec 23, 2026"
      },
      uz: {
        title: "Build an MCP server",
        track: "MCP Server Yaratish Amaliyoti",
        description:
          "Anthropic Claude Academy tomonidan berilgan Model Context Protocol serverini noldan qurish, maxsus tool sxemalari va resurs handlerlarini ishlab chiqish bo'yicha rasmiy sertifikat.",
        issuedDisplay: "23-dek, 2026"
      },
      ru: {
        title: "Build an MCP server",
        track: "Разработка MCP-серверов",
        description:
          "Официальный сертификат Anthropic Claude Academy по практической разработке серверов Model Context Protocol, проектированию схем инструментов и обработчиков ресурсов.",
        issuedDisplay: "23 дек, 2026"
      },
      zh: {
        title: "Build an MCP server",
        track: "MCP 服务器实战开发",
        description:
          "Anthropic Claude Academy 官方认证，掌握从零构建生产级 Model Context Protocol 服务器、自定义工具 Schema 与资源处理器。",
        issuedDisplay: "2026年12月23日"
      },
      es: {
        title: "Build an MCP server",
        track: "Implementación de Servidores MCP",
        description:
          "Credencial oficial de Anthropic Claude Academy que certifica la construcción práctica de servidores Model Context Protocol, esquemas de herramientas y controladores de recursos.",
        issuedDisplay: "23 dic 2026"
      },
      fr: {
        title: "Build an MCP server",
        track: "Développement de Serveurs MCP",
        description:
          "Certification officielle d'Anthropic Claude Academy validant l'implémentation pratique de serveurs Model Context Protocol, schémas d'outils et gestionnaires de ressources.",
        issuedDisplay: "23 déc. 2026"
      },
      ja: {
        title: "Build an MCP server",
        track: "MCP サーバー実装エンジニアリング",
        description:
          "Model Context Protocol（MCP）サーバーの実践的な構築、カスタムツールスキーマ設計、リソースハンドラ実装を証明する Anthropic Claude Academy 公式認定。",
        issuedDisplay: "2026年12月23日"
      },
      de: {
        title: "Build an MCP server",
        track: "MCP-Server-Entwicklung",
        description:
          "Offizielles Zertifikat der Anthropic Claude Academy für die praxisnahe Implementierung produktiver Model Context Protocol Server, Tool-Schemas und Ressourcen-Handler.",
        issuedDisplay: "23. Dez. 2026"
      },
      it: {
        title: "Build an MCP server",
        track: "Implementazione Server MCP",
        description:
          "Credenziale ufficiale Anthropic Claude Academy che certifica l'implementazione pratica di server Model Context Protocol, schemi di tool e gestori di risorse.",
        issuedDisplay: "23 dic 2026"
      },
      tr: {
        title: "Build an MCP server",
        track: "MCP Sunucusu Geliştirme",
        description:
          "Anthropic Claude Academy tarafından verilen Model Context Protocol sunucusu geliştirme, özel araç şemaları ve kaynak yöneticileri uygulama sertifikası.",
        issuedDisplay: "23 Ara 2026"
      },
      ar: {
        title: "Build an MCP server",
        track: "بناء وتطوير خوادم MCP",
        description:
          "شهادة رسمية من Anthropic Claude Academy توثق البناء العملي لخوادم Model Context Protocol وتصميم مخططات الأدوات ومعالجات الموارد.",
        issuedDisplay: "23 ديسمبر 2026"
      }
    }
  },
  {
    id: "ai-fluency-framework-and-foundations",
    number: "13",
    category: "ai",
    issuer: "Claude Academy · Anthropic",
    issuerShort: "Claude Academy",
    credentialId: "e12c08925468d18a84f4a1deb02c2028",
    shortCredentialId: "e12c0892...eb02c2028",
    issuedIso: "2026-12-23",
    verifyUrl: "https://academy.claude.com/verify/e12c08925468d18a84f4a1deb02c2028",
    imageSrc: "/images/certificates/ai-fluency-framework-and-foundations.png",
    imageWidth: 2200,
    imageHeight: 1612,
    accent: "highlight",
    skills: ["AI Fluency", "4D Framework", "Responsible AI", "AI Reasoning"],
    translations: {
      en: {
        title: "AI Fluency: Framework and Foundations",
        track: "Core AI Literacy & Strategy",
        description:
          "Verified Anthropic Claude Academy credential covering foundational AI fluency principles, human-AI delegation, critical discernment, and responsible evaluation frameworks.",
        issuedDisplay: "Dec 23, 2026"
      },
      uz: {
        title: "AI Fluency: Framework and foundations",
        track: "AI Savodxonlik va Strategik Asoslar",
        description:
          "Anthropic Claude Academy tomonidan berilgan AI bilan samarali hamkorlik qilish, vazifalarni taqsimlash, natijalarni tanqidiy tekshirish va mas'uliyatli AI asoslari sertifikati.",
        issuedDisplay: "23-dek, 2026"
      },
      ru: {
        title: "AI Fluency: Framework and foundations",
        track: "Фундаментальная AI-грамотность",
        description:
          "Официальный сертификат Anthropic Claude Academy по методологии AI Fluency: делегирование задач ИИ, критическая оценка результатов и ответственное применение.",
        issuedDisplay: "23 дек, 2026"
      },
      zh: {
        title: "AI Fluency: Framework and foundations",
        track: "AI 素养框架与基础",
        description:
          "Anthropic Claude Academy 官方认证，系统掌握人机协作委托、审慎辨析与负责任 AI 应用的核心素养框架。",
        issuedDisplay: "2026年12月23日"
      },
      es: {
        title: "AI Fluency: Framework and foundations",
        track: "Alfabetización y Estrategia IA",
        description:
          "Credencial verificada de Anthropic Claude Academy sobre principios fundamentales de AI Fluency, delegación humano-IA, discernimiento crítico y uso responsable.",
        issuedDisplay: "23 dic 2026"
      },
      fr: {
        title: "AI Fluency: Framework and foundations",
        track: "Fondamentaux & Stratégie IA",
        description:
          "Certification officielle d'Anthropic Claude Academy couvrant les principes clés d'AI Fluency, la délégation humain-IA, l'esprit critique et l'usage responsable.",
        issuedDisplay: "23 déc. 2026"
      },
      ja: {
        title: "AI Fluency: Framework and foundations",
        track: "AI リテラシー＆基盤戦略",
        description:
          "AI との適切な役割分担、出力の批判的検証、責任ある AI 活用の基本フレームワークを証明する Anthropic Claude Academy 公式認定。",
        issuedDisplay: "2026年12月23日"
      },
      de: {
        title: "AI Fluency: Framework and foundations",
        track: "KI-Kompetenz & Grundlagen",
        description:
          "Verifiziertes Zertifikat der Anthropic Claude Academy über zentrale AI-Fluency-Prinzipien, Aufgabenverteilung, kritische Prüfung und verantwortungsvollen KI-Einsatz.",
        issuedDisplay: "23. Dez. 2026"
      },
      it: {
        title: "AI Fluency: Framework and foundations",
        track: "Fondamenti e Strategia IA",
        description:
          "Credenziale ufficiale Anthropic Claude Academy dedicata ai principi di AI Fluency, delega uomo-IA, valutazione critica e utilizzo responsabile.",
        issuedDisplay: "23 dic 2026"
      },
      tr: {
        title: "AI Fluency: Framework and foundations",
        track: "Temel YZ Yetkinliği ve Çerçevesi",
        description:
          "Anthropic Claude Academy tarafından verilen AI Fluency ilkeleri, insan-yapay zeka iş bölümü, eleştirel değerlendirme ve sorumlu yapay zeka kullanımı sertifikası.",
        issuedDisplay: "23 Ara 2026"
      },
      ar: {
        title: "AI Fluency: Framework and foundations",
        track: "أساسيات وإطار إتقان الذكاء الاصطناعي",
        description:
          "شهادة رسمية من Anthropic Claude Academy تغطي مبادئ AI Fluency، تفويض المهام بين الإنسان والذكاء الاصطناعي، التقييم النقدي، والاستخدام المسؤول.",
        issuedDisplay: "23 ديسمبر 2026"
      }
    }
  }
];
