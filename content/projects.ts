import type { L } from "@/components/t";

// Selected work, newest first. A `draft` project shows without its full case study.

export type Cover = "match" | "claw" | "pipeline" | "bars" | "globe";

export type Project = {
  slug: string;
  title: L;
  kicker: L; // short category line
  year: string;
  start: string; // YYYY-MM, only to keep the list in order
  role: L;
  summary: L;
  cover: Cover;
  context: L;
  objectives: L[];
  contribution: L[];
  results?: L[];
  stack: L[];
  links?: { label: L; href: string }[];
  words: [string, string]; // two words set on the generated cover, like the LinkedIn banner
  image?: string; // a real photo in public/projects; without one, a generated cover is shown
  draft?: boolean; // case study still being written
};

const all: Project[] = [
  {
    slug: "antoo",
    title: { en: "Antoo", fr: "Antoo", zh: "Antoo" },
    kicker: { en: "Startup · Co-founder matching", fr: "Startup · Mise en relation de co-fondateurs", zh: "初创公司 · 联合创始人匹配" },
    year: "2024 - 2026",
    start: "2024-05",
    role: { en: "Co-founder & CEO", fr: "Co-fondateur et CEO", zh: "联合创始人兼首席执行官" },
    summary: {
      en: "A platform that helps entrepreneurs in France find the right co-founder. From zero to 100+ users.",
      fr: "Une plateforme qui aide les entrepreneurs en France à trouver le bon co-fondateur. De zéro à plus de 100 utilisateurs.",
      zh: "一个帮助法国创业者找到合适联合创始人的平台。从零做到 100 多名用户。",
    },
    cover: "match",
    words: ["MATCH", "FOUNDERS"],
    context: {
      en: "Finding the right co-founder is one of the hardest early steps for an entrepreneur. Antoo set out to make that match easier for founders in France.",
      fr: "Trouver le bon co-fondateur est l'une des premières étapes les plus difficiles pour un entrepreneur. Antoo voulait rendre cette rencontre plus simple pour les fondateurs en France.",
      zh: "找到合适的联合创始人，是创业初期最难的一步之一。Antoo 的目标，就是让法国的创业者更容易找到彼此。",
    },
    objectives: [
      { en: "Validate the need with real entrepreneurs.", fr: "Valider le besoin auprès de vrais entrepreneurs.", zh: "与真实的创业者一起验证需求。" },
      { en: "Launch an MVP quickly and grow a first community.", fr: "Lancer rapidement un MVP et réunir une première communauté.", zh: "快速上线 MVP，建立第一批用户社区。" },
      { en: "Build partnerships with the entrepreneurship ecosystem.", fr: "Nouer des partenariats avec l'écosystème entrepreneurial.", zh: "与创业生态中的各方建立合作。" },
    ],
    contribution: [
      { en: "Led a three-person team (CTO, CMO) in product sprints.", fr: "Direction d'une équipe de trois personnes (CTO, CMO) en sprints produit.", zh: "带领三人团队（CTO、CMO）进行产品冲刺。" },
      {
        en: "Ran user research, wrote functional specifications and shipped a no-code MVP.",
        fr: "Recherche utilisateur, rédaction des spécifications fonctionnelles et lancement d'un MVP no-code.",
        zh: "开展用户调研，撰写功能需求规格，并上线无代码 MVP。",
      },
      {
        en: "Set up the first product metrics: sign-ups, onboarding conversion and activation.",
        fr: "Mise en place des premiers indicateurs produit : inscriptions, conversion de l'onboarding et activation.",
        zh: "建立第一批产品指标：注册量、引导转化率和激活率。",
      },
      { en: "Pitched at Université Paris-Dauphine and Paris-Assas.", fr: "Pitchs à l'Université Paris-Dauphine et à Paris-Assas.", zh: "在巴黎第九大学（Dauphine）和巴黎第二大学（Assas）路演。" },
    ],
    results: [
      {
        en: "100+ users and 20+ partnerships with associations and institutions.",
        fr: "Plus de 100 utilisateurs et plus de 20 partenariats avec des associations et des institutions.",
        zh: "100 多名用户，与协会和机构建立了 20 多项合作。",
      },
      {
        en: "Incubated at NEOMA StartupLab, French National Student-Entrepreneur Status (Pépite) awarded twice.",
        fr: "Incubé au NEOMA StartupLab, Statut national d'étudiant-entrepreneur (Pépite) obtenu deux fois.",
        zh: "入驻 NEOMA StartupLab 孵化器，两次获得法国国家学生创业者身份（Pépite）。",
      },
      {
        en: "Featured in a TalTech news article on student founders.",
        fr: "Cité dans un article de TalTech sur les étudiants fondateurs.",
        zh: "被 TalTech 一篇关于学生创业者的报道收录。",
      },
    ],
    stack: [
      { en: "Product management", fr: "Product management", zh: "产品管理" },
      { en: "User research", fr: "Recherche utilisateur", zh: "用户调研" },
      { en: "No-code", fr: "No-code", zh: "无代码" },
      { en: "Product metrics", fr: "Indicateurs produit", zh: "产品指标" },
    ],
    links: [
      { label: { en: "Antoo on LinkedIn", fr: "Antoo sur LinkedIn", zh: "Antoo 领英主页" }, href: "https://www.linkedin.com/company/antoo-app/" },
      {
        label: { en: "TalTech article", fr: "Article TalTech", zh: "TalTech 报道" },
        href: "https://taltech.ee/en/news/startup-founders-and-future-builders-how-taltech-sbg-empowers-entrepreneurial-students",
      },
      { label: { en: "Pitch at Dauphine", fr: "Pitch à Dauphine", zh: "Dauphine 路演" }, href: "https://www.linkedin.com/feed/update/urn:li:activity:7273290593445806080/" },
      { label: { en: "NEOMA StartupLab", fr: "NEOMA StartupLab", zh: "NEOMA StartupLab" }, href: "https://startuplab.neoma-bs.fr/fr/" },
      {
        label: { en: "Student-Entrepreneur Status", fr: "Statut Étudiant-Entrepreneur", zh: "学生创业者身份" },
        href: "https://www.enseignementsup-recherche.gouv.fr/fr/statut-national-etudiant-entrepreneur-46412",
      },
    ],
  },
  {
    slug: "openclaw",
    title: { en: "OpenClaw hackathon", fr: "Hackathon OpenClaw", zh: "OpenClaw 黑客松" },
    kicker: { en: "Hackathon · Shenzhen", fr: "Hackathon · Shenzhen", zh: "黑客松 · 深圳" },
    year: "2026",
    start: "2026-12",
    role: { en: "Participant", fr: "Participant", zh: "参赛者" },
    summary: {
      en: "My first hackathon: with three classmates, a digital twin of a car factory that AI agents can read.",
      fr: "Mon premier hackathon : avec trois camarades, le jumeau numérique d'une usine automobile que des agents IA savent lire.",
      zh: "我的第一次黑客松：与三位同学一起，打造了一个 AI 智能体可以读取的汽车工厂数字孪生。",
    },
    cover: "claw",
    words: ["BUILD", "SHENZHEN"],
    context: {
      en: "A trip to Shenzhen during my semester in China gave me my first hackathon, ClawHack, built around OpenClaw AI agents. We were a team of four classmates.",
      fr: "Un voyage à Shenzhen pendant mon semestre en Chine m'a permis de faire mon premier hackathon, ClawHack, autour des agents IA OpenClaw. Nous étions une équipe de quatre camarades de classe.",
      zh: "在中国交换期间的一次深圳之行，让我参加了人生第一场黑客松 ClawHack，主题围绕 OpenClaw AI 智能体。我们是由四位同学组成的团队。",
    },
    objectives: [
      {
        en: "Build OpenFactory: a real-time digital twin of a car assembly line, run by a crew of AI agents.",
        fr: "Construire OpenFactory : le jumeau numérique en temps réel d'une chaîne d'assemblage automobile, piloté par une équipe d'agents IA.",
        zh: "打造 OpenFactory：一个由 AI 智能体团队运行的汽车装配线实时数字孪生。",
      },
      {
        en: "Keep a human in charge: the twin simulates, the agents propose, a human decides.",
        fr: "Laisser l'humain aux commandes : le jumeau simule, les agents proposent, un humain décide.",
        zh: "让人类掌握决定权：数字孪生负责模拟，智能体提出建议，最终由人来决定。",
      },
    ],
    contribution: [
      {
        en: "Built the OpenClaw AI agents: the crew that reads the twin, weighs the options and proposes actions.",
        fr: "J'ai créé les agents IA OpenClaw : l'équipe qui lit le jumeau, pèse les options et propose des actions.",
        zh: "搭建了 OpenClaw AI 智能体：由它们读取数字孪生、权衡方案并提出行动建议。",
      },
      {
        en: "Designed the interface with Claude Code.",
        fr: "J'ai conçu l'interface avec Claude Code.",
        zh: "使用 Claude Code 设计了界面。",
      },
    ],
    stack: [
      { en: "AI agents", fr: "Agents IA", zh: "AI 智能体" },
      { en: "Next.js", fr: "Next.js", zh: "Next.js" },
      { en: "Python", fr: "Python", zh: "Python" },
    ],
    links: [
      { label: { en: "OpenFactory on GitHub", fr: "OpenFactory sur GitHub", zh: "GitHub 上的 OpenFactory" }, href: "https://github.com/Ldvccc/OpenFactory" },
      { label: { en: "ClawCon event", fr: "Événement ClawCon", zh: "ClawCon 活动" }, href: "https://luma.com/9dvpb26c" },
    ],
  },
  {
    slug: "funding-pipeline",
    title: { en: "Funding pipeline", fr: "Pipeline de financements", zh: "资助机会数据管道" },
    kicker: { en: "Automation · AI SaaS", fr: "Automatisation · SaaS d'IA", zh: "自动化 · 人工智能 SaaS" },
    year: "2026",
    start: "2026-01",
    role: { en: "Product & Customer Success Manager at Ouisub", fr: "Product & Customer Success Manager chez Ouisub", zh: "Ouisub 产品与客户成功经理" },
    summary: {
      en: "Helping automate the collection of 1,000+ funding opportunities for French non-profits.",
      fr: "Participer à l'automatisation de la collecte de plus de 1 000 opportunités de financement pour les associations françaises.",
      zh: "参与为法国非营利组织自动化收集 1,000 多个资助机会。",
    },
    cover: "pipeline",
    words: ["AUTOMATE", "FUNDING*"],
    context: {
      en: "Ouisub is an AI SaaS platform that helps French non-profits find funding. Its value depends on a large, clean and up-to-date base of funding opportunities.",
      fr: "Ouisub est une plateforme SaaS d'IA qui aide les associations françaises à trouver des financements. Sa valeur dépend d'une base d'opportunités de financement large, propre et à jour.",
      zh: "Ouisub 是一个帮助法国非营利组织寻找资金的人工智能 SaaS 平台。它的价值取决于一个规模大、数据干净且持续更新的资助机会数据库。",
    },
    objectives: [
      { en: "Collect and structure funding opportunities faster.", fr: "Collecter et structurer les opportunités de financement plus vite.", zh: "更快地收集和整理资助机会。" },
      { en: "Improve data quality and turnaround time.", fr: "Améliorer la qualité des données et les délais de traitement.", zh: "提升数据质量，缩短处理时间。" },
      {
        en: "Keep 50 client accounts satisfied and bring their needs back to the product team.",
        fr: "Garder 50 comptes clients satisfaits et remonter leurs besoins à l'équipe produit.",
        zh: "让 50 个客户账户保持满意，并把他们的需求反馈给产品团队。",
      },
    ],
    contribution: [
      {
        en: "Helped automate the collection and structuring of 1,000+ funding opportunities with Excel and n8n.",
        fr: "Participation à l'automatisation de la collecte et de la structuration de plus de 1 000 opportunités de financement avec Excel et n8n.",
        zh: "参与用 Excel 和 n8n 自动化收集和整理 1,000 多个资助机会。",
      },
      {
        en: "Looked after a portfolio of 50 client accounts: onboarding, follow-up and retention.",
        fr: "Suivi d'un portefeuille de 50 comptes clients : onboarding, suivi et fidélisation.",
        zh: "负责 50 个客户账户：客户引导、跟进和留存。",
      },
      {
        en: "Turned user feedback into feature requests for the product team.",
        fr: "Transformation des retours utilisateurs en demandes de fonctionnalités pour l'équipe produit.",
        zh: "把用户反馈转化为给产品团队的功能需求。",
      },
    ],
    stack: [
      { en: "n8n", fr: "n8n", zh: "n8n" },
      { en: "Excel", fr: "Excel", zh: "Excel" },
      { en: "Customer success", fr: "Customer success", zh: "客户成功" },
      { en: "Product feedback", fr: "Retours produit", zh: "产品反馈" },
    ],
    links: [{ label: { en: "Ouisub", fr: "Ouisub", zh: "Ouisub" }, href: "https://ouisub.fr" }],
  },
  {
    slug: "kpi-dashboards",
    title: { en: "First KPI dashboards", fr: "Premiers tableaux de bord KPI", zh: "第一批 KPI 看板" },
    kicker: { en: "Data · Operations", fr: "Data · Opérations", zh: "数据 · 运营" },
    year: "2023",
    start: "2023-06",
    role: { en: "Operations Analyst at B'Altech", fr: "Analyste des opérations chez B'Altech", zh: "B'Altech 运营分析师" },
    summary: {
      en: "Rebuilding 20+ years of accounting records into a company's first KPI dashboards.",
      fr: "Reconstruire plus de 20 ans de comptabilité pour créer les premiers tableaux de bord KPI d'une entreprise.",
      zh: "把一家公司 20 多年的财务记录重建为它的第一批 KPI 看板。",
    },
    cover: "bars",
    words: ["ANALYZE", "KPI*"],
    context: {
      en: "A small company with two decades of accounting records and no clear view of its numbers. Management needed visibility to make decisions.",
      fr: "Une petite entreprise avec vingt ans de comptabilité et aucune vision claire de ses chiffres. La direction avait besoin de visibilité pour décider.",
      zh: "一家小公司积累了二十年的财务记录，却看不清自己的经营数据。管理层需要清晰的数据来做决策。",
    },
    objectives: [
      { en: "Bring the historical records into one structured system.", fr: "Rassembler l'historique dans un seul système structuré.", zh: "把历史记录整合进一个结构化的系统。" },
      { en: "Give management its first KPIs.", fr: "Donner à la direction ses premiers KPI.", zh: "为管理层提供第一批 KPI。" },
    ],
    contribution: [
      {
        en: "Rebuilt 20+ years of accounting records into a structured Excel system, with the external accountant.",
        fr: "Reconstruction de plus de 20 ans de comptabilité dans un système Excel structuré, avec l'expert-comptable externe.",
        zh: "与外部会计师合作，将 20 多年的财务记录重建为结构化的 Excel 系统。",
      },
      {
        en: "Analysed 1,000+ sales records to identify commercial improvements.",
        fr: "Analyse de plus de 1 000 ventes pour identifier des pistes d'amélioration commerciale.",
        zh: "分析 1,000 多条销售记录，找出商业改进方向。",
      },
      {
        en: "Built the company's first KPI dashboards for management.",
        fr: "Création des premiers tableaux de bord KPI de l'entreprise pour la direction.",
        zh: "为管理层搭建了公司的第一批 KPI 看板。",
      },
    ],
    stack: [
      { en: "Excel", fr: "Excel", zh: "Excel" },
      { en: "KPI reporting", fr: "Reporting KPI", zh: "KPI 报告" },
      { en: "Sales analysis", fr: "Analyse des ventes", zh: "销售分析" },
    ],
    links: [{ label: { en: "B'Altech", fr: "B'Altech", zh: "B'Altech" }, href: "https://baltech-france.com" }],
  },
  {
    slug: "this-website",
    title: { en: "This website", fr: "Ce site", zh: "这个网站" },
    kicker: { en: "Design · Code", fr: "Design · Code", zh: "设计 · 代码" },
    year: "2026",
    start: "2026-12",
    role: { en: "Design, content & build", fr: "Design, contenu et développement", zh: "设计、内容与开发" },
    summary: {
      en: "My own website, designed and built while learning to code.",
      fr: "Mon propre site, conçu et construit en apprenant à coder.",
      zh: "我自己的网站，一边学编程一边设计和搭建。",
    },
    cover: "globe",
    words: ["DESIGN", "CODE*"],
    context: {
      en: "I wanted a personal site with real character instead of a template: a place for my work, my path and what I'm curious about.",
      fr: "Je voulais un site personnel avec un vrai caractère plutôt qu'un template : un endroit pour mon travail, mon parcours et ce qui me rend curieux.",
      zh: "我想要一个有个性的个人网站，而不是套用模板：一个展示我的作品、经历和兴趣的地方。",
    },
    objectives: [
      { en: "A clean, data-inspired design with its own identity.", fr: "Un design épuré, inspiré de la data, avec sa propre identité.", zh: "简洁、以数据为灵感、有自己风格的设计。" },
      { en: "Clean, maintainable code I understand.", fr: "Un code propre, maintenable, et que je comprends.", zh: "干净、易维护、我自己能看懂的代码。" },
    ],
    contribution: [
      { en: "Art direction, writing and structure.", fr: "Direction artistique, rédaction et structure.", zh: "艺术指导、文案撰写和结构设计。" },
      {
        en: "Built with Next.js, TypeScript and Tailwind CSS, with an AI pair programmer.",
        fr: "Développé avec Next.js, TypeScript et Tailwind CSS, avec une IA comme binôme de programmation.",
        zh: "使用 Next.js、TypeScript 和 Tailwind CSS 开发，并与 AI 结对编程。",
      },
      { en: "An intro and animations with GSAP and Motion.", fr: "Une intro et des animations avec GSAP et Motion.", zh: "用 GSAP 和 Motion 制作开场动画和交互动效。" },
      { en: "Available in English, French and Chinese.", fr: "Disponible en anglais, en français et en chinois.", zh: "支持英文、法文和中文。" },
    ],
    stack: [
      { en: "Next.js", fr: "Next.js", zh: "Next.js" },
      { en: "TypeScript", fr: "TypeScript", zh: "TypeScript" },
      { en: "Tailwind CSS", fr: "Tailwind CSS", zh: "Tailwind CSS" },
      { en: "GSAP", fr: "GSAP", zh: "GSAP" },
      { en: "Motion", fr: "Motion", zh: "Motion" },
    ],
    links: [{ label: { en: "Source code", fr: "Code source", zh: "源代码" }, href: "https://github.com/SachaMrsse/personal-website" }],
  },
];

export const projects = [...all].sort((a, b) => b.start.localeCompare(a.start));
