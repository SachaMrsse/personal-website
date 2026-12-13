import type { L } from "@/components/t";

// Timeline, written newest first. Source: CV (EN, 2027) and LinkedIn.
// The site shows it newest first, without hidden items: use `entries` below, never `timeline` directly.

export type Kind = "work" | "education" | "milestone";

export type TimelineItem = {
  year: string; // used to group items
  period: string;
  kind: Kind;
  title: L;
  org: string;
  place: L;
  summary?: L; // one line: what the place is
  points?: L[];
  tags?: L[];
  caseStudy?: string; // slug in content/projects.ts
  links?: { label: L; href: string }[];
  url?: string; // official site of the organisation or programme
  logo?: string; // tile in public/marks, shown in its real colours
  next?: boolean; // the next step, drawn as an open bar on the chart
  segments?: string[]; // when the item ran in several stretches (NEOMA between exchanges and internships)
  featured?: boolean; // an event shown with the roles on the Experience page
  hidden?: boolean; // kept for later, not shown on the site
  side?: boolean; // a side job: listed small at the bottom of Experience, not in the roles or the chart
};

// Official page of the French National Student-Entrepreneur Status (awarded twice, for Antoo).
const PEPITE = "https://www.enseignementsup-recherche.gouv.fr/fr/statut-national-etudiant-entrepreneur-46412";

export const timeline: TimelineItem[] = [
  {
    year: "2026",
    period: "Dec 2026",
    kind: "milestone",
    title: { en: "Hackathon", fr: "Hackathon", zh: "黑客松" },
    org: "OpenClaw",
    logo: "/marks/openclaw.png",
    url: "https://luma.com/9dvpb26c",
    featured: true,
    caseStudy: "openclaw",
    place: { en: "Shenzhen, China", fr: "Shenzhen, Chine", zh: "中国深圳" },
    summary: {
      en: "My first hackathon, on a trip to Shenzhen, with three classmates.",
      fr: "Mon premier hackathon, lors d'un voyage à Shenzhen, avec trois camarades de classe.",
      zh: "我的第一次黑客松，在深圳之行期间，与三位同学一起参加。",
    },
    links: [{ label: { en: "OpenFactory on GitHub", fr: "OpenFactory sur GitHub", zh: "GitHub 上的 OpenFactory" }, href: "https://github.com/Ldvccc/OpenFactory" }],
  },
  {
    year: "2027",
    period: "From Feb 2027",
    kind: "milestone",
    title: { en: "End-of-studies internship, 6 months", fr: "Stage de fin d'études, 6 mois", zh: "毕业实习，6 个月" },
    org: "Next step",
    place: { en: "Paris, Bordeaux or Auckland", fr: "Paris, Bordeaux ou Auckland", zh: "巴黎、波尔多或奥克兰" },
    points: [
      {
        en: "Looking for a 6-month end-of-studies internship starting between February and April 2027, in tech or venture capital.",
        fr: "Je cherche un stage de fin d'études de 6 mois, qui commence entre février et avril 2027, dans la tech ou le capital-risque.",
        zh: "正在寻找一份 6 个月的毕业实习，2027 年 2 月至 4 月间开始，方向为科技或风险投资。",
      },
    ],
    next: true,
  },
  {
    year: "2026",
    period: "Jul - Aug 2026",
    kind: "work",
    title: { en: "Summer job, restaurant team member", fr: "Job d'été, employé polyvalent en restauration", zh: "暑期工，餐厅全能员工" },
    org: "Vagues & Océanes",
    logo: "/marks/vagues-oceanes.png",
    side: true,
    place: { en: "Sarlat, France", fr: "Sarlat, France", zh: "法国萨尔拉" },
    summary: {
      en: "A summer job to fund my semester in China.",
      fr: "Un job d'été pour financer mon semestre en Chine.",
      zh: "为了攒够去中国交换的费用而做的暑期工作。",
    },
    points: [
      {
        en: "Worked almost every day all summer, with one day off a week.",
        fr: "J'ai travaillé presque tous les jours de l'été, avec un seul jour de repos par semaine.",
        zh: "整个夏天几乎每天上班，每周只休息一天。",
      },
      {
        en: "That money took me to Guangzhou, Hangzhou, Beijing and Chongqing. With what's left, I'm planning a trip to a more remote province.",
        fr: "Cet argent m'a permis de voyager à Canton, Hangzhou, Pékin et Chongqing. Avec ce qu'il reste, je prépare un voyage dans une province plus éloignée.",
        zh: "这笔钱让我去了广州、杭州、北京和重庆。剩下的钱，我打算去一个更偏远的省份旅行。",
      },
    ],
  },
  {
    year: "2026",
    period: "Sep 2026 - Jan 2027",
    kind: "education",
    title: { en: "Dual Master's, Innovation & Entrepreneurship", fr: "Double Master, Innovation et Entrepreneuriat", zh: "创新与创业双硕士" },
    org: "Shanghai University (UTSEUS)",
    logo: "/marks/shanghai.png",
    url: "https://utseus.shu.edu.cn/en/Education_en/IE2_for_master.htm",
    place: { en: "Shanghai, China", fr: "Shanghai, Chine", zh: "中国上海" },
    points: [
      {
        en: "Company visits to IKEA China and ZucZug. La French Tech Shanghai, Founders Pitch, Green Next.",
        fr: "Visites d'entreprises chez IKEA Chine et ZucZug. La French Tech Shanghai, Founders Pitch, Green Next.",
        zh: "参访宜家中国和素然（ZucZug）。参加 La French Tech Shanghai、Founders Pitch 和 Green Next 活动。",
      },
      {
        en: "Start2 pitch events and the German Night at WeWork.",
        fr: "Soirées de pitch Start2 et la German Night au WeWork.",
        zh: "参加 Start2 路演活动，以及 WeWork 的德国之夜（German Night）。",
      },
      {
        en: "Study trip to Shenzhen: InnovNext, Robot Valley, muShenzhen and S-Tron, where I tried an exoskeleton. Then my first hackathon.",
        fr: "Voyage d'études à Shenzhen : InnovNext, Robot Valley, muShenzhen et S-Tron, où j'ai testé un exosquelette. Puis mon premier hackathon.",
        zh: "深圳学习之旅：参访 InnovNext、机器人谷、muShenzhen 和 S-Tron，在那里亲身体验了外骨骼。随后参加了我的第一场黑客松。",
      },
    ],
  },
  {
    year: "2026",
    period: "Jan - Jul 2026",
    kind: "work",
    title: { en: "Product & Customer Success Manager Intern", fr: "Stagiaire Product & Customer Success Manager", zh: "产品与客户成功经理实习生" },
    org: "Ouisub",
    url: "https://ouisub.fr",
    logo: "/marks/ouisub.png",
    place: { en: "Marseille, France", fr: "Marseille, France", zh: "法国马赛" },
    summary: {
      en: "An AI SaaS that helps French non-profits find funding.",
      fr: "Un SaaS d'IA qui aide les associations françaises à trouver des financements.",
      zh: "一款帮助法国非营利组织寻找资金的人工智能 SaaS。",
    },
    points: [
      {
        en: "Ran a portfolio of 50 client accounts end to end: onboarding, follow-up and retention.",
        fr: "Gestion de bout en bout d'un portefeuille de 50 comptes clients : onboarding, suivi et fidélisation.",
        zh: "全流程负责 50 个客户账户：客户引导、跟进和留存。",
      },
      {
        en: "Helped automate the collection and structuring of 1,000+ funding opportunities (Excel, n8n).",
        fr: "Participation à l'automatisation de la collecte et de la structuration de plus de 1 000 opportunités de financement (Excel, n8n).",
        zh: "参与自动化收集和整理 1,000 多个资助机会（Excel、n8n）。",
      },
      {
        en: "Turned what clients told me into feature requests for the product team.",
        fr: "Transformation des retours clients en demandes de fonctionnalités pour l'équipe produit.",
        zh: "把客户的反馈转化为给产品团队的功能需求。",
      },
    ],
    tags: [
      { en: "Customer success", fr: "Customer success", zh: "客户成功" },
      { en: "Product feedback", fr: "Retours produit", zh: "产品反馈" },
      { en: "n8n", fr: "n8n", zh: "n8n" },
      { en: "Excel", fr: "Excel", zh: "Excel" },
    ],
    caseStudy: "funding-pipeline",
  },
  {
    year: "2025",
    period: "Sep 2025 - Jan 2026",
    kind: "work",
    title: { en: "Digital & Tech Ambassador", fr: "Ambassadeur Digital & Tech", zh: "数字与科技大使" },
    org: "NEOMA Business School",
    hidden: true, // to show somewhere else later
    url: "https://neoma-bs.com",
    place: { en: "Reims, France", fr: "Reims, France", zh: "法国兰斯" },
  },
  {
    year: "2025",
    period: "Feb - Jun 2025",
    kind: "education",
    title: { en: "Erasmus Exchange, Business & Management", fr: "Échange Erasmus, Business & Management", zh: "伊拉斯谟交换项目，商业与管理" },
    org: "TalTech",
    logo: "/marks/taltech.png",
    url: "https://taltech.ee/en",
    place: { en: "Tallinn, Estonia", fr: "Tallinn, Estonie", zh: "爱沙尼亚塔林" },
    points: [
      {
        en: "Financial modelling, money & financial institutions, entrepreneurship & business planning.",
        fr: "Modélisation financière, monnaie et institutions financières, entrepreneuriat et business plan.",
        zh: "财务建模、货币与金融机构、创业与商业计划。",
      },
    ],
  },
  {
    year: "2024",
    period: "May 2024 - May 2026",
    kind: "work",
    title: { en: "Co-Founder & CEO", fr: "Co-fondateur et CEO", zh: "联合创始人兼首席执行官" },
    org: "Antoo",
    logo: "/marks/antoo.png",
    place: { en: "Paris, France", fr: "Paris, France", zh: "法国巴黎" },
    summary: {
      en: "The platform I co-founded to help entrepreneurs in France find the right co-founder.",
      fr: "La plateforme que j'ai co-fondée pour aider les entrepreneurs en France à trouver le bon co-fondateur.",
      zh: "我联合创办的平台，帮助法国的创业者找到合适的联合创始人。",
    },
    points: [
      {
        en: "Took it from zero to 100+ users and 20+ partnerships with associations and institutions.",
        fr: "De zéro à plus de 100 utilisateurs et plus de 20 partenariats avec des associations et des institutions.",
        zh: "从零做到 100 多名用户，并与协会和机构建立了 20 多项合作。",
      },
      {
        en: "Led a three-person team (CTO, CMO) in product sprints.",
        fr: "Direction d'une équipe de trois personnes (CTO, CMO) en sprints produit.",
        zh: "带领三人团队（CTO、CMO）进行产品冲刺。",
      },
      {
        en: "Ran user research, wrote the specifications, shipped a no-code MVP and set up the first product metrics.",
        fr: "Recherche utilisateur, rédaction des spécifications, lancement d'un MVP no-code et mise en place des premiers indicateurs produit.",
        zh: "开展用户调研，撰写需求规格，上线无代码 MVP，并建立了第一批产品指标。",
      },
      {
        en: "Pitched at Université Paris-Dauphine and Paris-Assas. Incubated at NEOMA.",
        fr: "Pitchs à l'Université Paris-Dauphine et à Paris-Assas. Incubé à NEOMA.",
        zh: "在巴黎第九大学（Dauphine）和巴黎第二大学（Assas）路演。入驻 NEOMA 孵化器。",
      },
    ],
    tags: [
      { en: "Entrepreneurship", fr: "Entrepreneuriat", zh: "创业" },
      { en: "Product management", fr: "Product management", zh: "产品管理" },
      { en: "User research", fr: "Recherche utilisateur", zh: "用户调研" },
      { en: "No-code", fr: "No-code", zh: "无代码" },
    ],
    caseStudy: "antoo",
    links: [
      {
        label: { en: "TalTech article", fr: "Article TalTech", zh: "TalTech 报道" },
        href: "https://taltech.ee/en/news/startup-founders-and-future-builders-how-taltech-sbg-empowers-entrepreneurial-students",
      },
      { label: { en: "NEOMA StartupLab", fr: "NEOMA StartupLab", zh: "NEOMA StartupLab" }, href: "https://startuplab.neoma-bs.fr/fr/" },
      { label: { en: "Student-Entrepreneur Status", fr: "Statut Étudiant-Entrepreneur", zh: "学生创业者身份" }, href: PEPITE },
      { label: { en: "Antoo on LinkedIn", fr: "Antoo sur LinkedIn", zh: "Antoo 领英主页" }, href: "https://www.linkedin.com/company/antoo-app/" },
    ],
  },
  {
    year: "2024",
    period: "Sep 2024",
    hidden: true, // to show somewhere else later
    kind: "milestone",
    title: { en: "National Student-Entrepreneur Status", fr: "Statut national d'étudiant-entrepreneur", zh: "法国国家学生创业者身份" },
    org: "Pépite France",
    place: { en: "France", fr: "France", zh: "法国" },
    points: [{ en: "Awarded twice, for Antoo.", fr: "Obtenu deux fois, pour Antoo.", zh: "凭借 Antoo 两次获得。" }],
  },
  {
    year: "2024",
    period: "Jul - Dec 2024",
    kind: "work",
    title: { en: "Business Developer & Account Manager Intern", fr: "Stagiaire Business Developer & Account Manager", zh: "业务拓展与客户经理实习生" },
    org: "Ubiq",
    logo: "/marks/ubiq.png",
    url: "https://www.ubiq.fr",
    place: { en: "Paris, France", fr: "Paris, France", zh: "法国巴黎" },
    points: [
      {
        en: "Took a B2B deal from a first LinkedIn message to a signed €7,200 contract.",
        fr: "Un deal B2B mené du premier message LinkedIn jusqu'à un contrat signé de 7 200 €.",
        zh: "从第一条领英消息开始，促成一份 7,200 欧元的 B2B 合同签约。",
      },
      {
        en: "Managed the pipeline and the client follow-up in Pipedrive.",
        fr: "Gestion du pipeline et du suivi client dans Pipedrive.",
        zh: "在 Pipedrive 中管理销售管道和客户跟进。",
      },
    ],
    tags: [
      { en: "Business development", fr: "Business development", zh: "业务拓展" },
      { en: "Account management", fr: "Gestion de comptes", zh: "客户管理" },
      { en: "Pipedrive", fr: "Pipedrive", zh: "Pipedrive" },
    ],
  },
  {
    year: "2024",
    period: "Oct 2024",
    kind: "milestone",
    title: { en: "Guest speaker", fr: "Intervenant invité", zh: "特邀讲者" },
    org: "Genius Dauphine",
    logo: "/marks/genius.png",
    url: "https://www.geniusfederation.org/en",
    place: { en: "Paris, France", fr: "Paris, France", zh: "法国巴黎" },
    points: [
      {
        en: "Workshops on entrepreneurship and MVP development for student founders.",
        fr: "Ateliers sur l'entrepreneuriat et le développement de MVP pour des étudiants fondateurs.",
        zh: "为学生创业者举办关于创业和 MVP 开发的工作坊。",
      },
    ],
    links: [
      {
        label: { en: "LinkedIn post", fr: "Post LinkedIn", zh: "领英帖子" },
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7273290593445806080/",
      },
    ],
  },
  {
    year: "2024",
    period: "Apr - May 2024",
    kind: "milestone",
    title: { en: "Volunteer", fr: "Bénévole", zh: "志愿者" },
    org: "VivaTech",
    logo: "/marks/vivatech.png",
    url: "https://vivatech.com",
    place: { en: "Paris, France", fr: "Paris, France", zh: "法国巴黎" },
  },
  {
    year: "2023",
    period: "Sep 2023 - Jan 2024",
    kind: "education",
    title: { en: "Web Development Certificate", fr: "Certificat en développement web", zh: "网页开发证书" },
    org: "Epitech",
    logo: "/marks/epitech.png",
    url: "https://www.epitech.eu",
    place: { en: "Paris, France", fr: "Paris, France", zh: "法国巴黎" },
    points: [{ en: "HTML & CSS, SQL, PHP and JavaScript.", fr: "HTML et CSS, SQL, PHP et JavaScript.", zh: "HTML 与 CSS、SQL、PHP 和 JavaScript。" }],
  },
  {
    year: "2023",
    period: "Jun - Aug 2023",
    kind: "work",
    title: { en: "Operations Analyst Intern", fr: "Stagiaire Analyste des opérations", zh: "运营分析实习生" },
    org: "B'Altech",
    url: "https://baltech-france.com",
    logo: "/marks/baltech.png",
    place: { en: "Paris area, France", fr: "Région parisienne, France", zh: "法国巴黎地区" },
    points: [
      {
        en: "Rebuilt 20+ years of accounting records into a structured Excel system, with the external accountant.",
        fr: "Reconstruction de plus de 20 ans de comptabilité dans un système Excel structuré, avec l'expert-comptable externe.",
        zh: "与外部会计师合作，将 20 多年的财务记录重建为结构化的 Excel 系统。",
      },
      {
        en: "Analysed 1,000+ sales records to find commercial improvements.",
        fr: "Analyse de plus de 1 000 ventes pour trouver des pistes d'amélioration commerciale.",
        zh: "分析 1,000 多条销售记录，寻找商业改进方向。",
      },
      {
        en: "Built the company's first KPI dashboards for management.",
        fr: "Création des premiers tableaux de bord KPI de l'entreprise pour la direction.",
        zh: "为管理层搭建了公司的第一批 KPI 看板。",
      },
    ],
    tags: [
      { en: "Excel", fr: "Excel", zh: "Excel" },
      { en: "KPI reporting", fr: "Reporting KPI", zh: "KPI 报告" },
      { en: "Sales analysis", fr: "Analyse des ventes", zh: "销售分析" },
    ],
    caseStudy: "kpi-dashboards",
  },
  {
    year: "2022",
    period: "Sep 2022 - Aug 2027",
    kind: "education",
    title: { en: "Master of Technology Management (TEMA)", fr: "Master en Technology Management (TEMA)", zh: "科技管理硕士（TEMA）" },
    org: "NEOMA Business School",
    logo: "/marks/neoma.png",
    url: "https://neoma-bs.com/programmes/tema",
    segments: ["Sep 2022 - May 2023", "Feb - Jun 2024", "Sep - Dec 2025"],
    place: { en: "Reims, France", fr: "Reims, France", zh: "法国兰斯" },
    points: [
      {
        en: "Digital Transformation track, SQL and Python electives. GPA 3.6/4.0.",
        fr: "Parcours Transformation digitale, options SQL et Python. GPA 3,6/4,0.",
        zh: "数字化转型方向，选修 SQL 和 Python。GPA 3.6/4.0。",
      },
    ],
  },
];

// Real figures from the roles above, shown as counters on the Experience page.
export const highlights: { value: number; prefix?: string; suffix: string; label: L; org: string }[] = [
  { value: 100, suffix: "+", label: { en: "users on Antoo, from zero", fr: "utilisateurs sur Antoo, partis de zéro", zh: "名 Antoo 用户，从零起步" }, org: "Antoo" },
  { value: 50, suffix: "", label: { en: "client accounts looked after", fr: "comptes clients suivis", zh: "个负责的客户账户" }, org: "Ouisub" },
  { value: 1000, suffix: "+", label: { en: "funding opportunities automated", fr: "opportunités de financement automatisées", zh: "个自动化处理的资助机会" }, org: "Ouisub" },
  { value: 7200, prefix: "€", suffix: "", label: { en: "B2B contract, first message to signature", fr: "contrat B2B, du premier message à la signature", zh: "B2B 合同，从第一条消息到签约" }, org: "Ubiq" },
];

// Reads a period ("Sep 2025 - Jan 2026", "Jan - Jul 2026", "Dec 2026", "From Jan 2027")
// into [start, end) in months since 2022, so lists and the chart sort on real dates.
export const FROM = 2022;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function span(period: string): [number, number] {
  const parts = period.replace(/^From\s+/, "").split(/\s+-\s+/);
  const read = (s: string, fallbackYear?: number) => {
    const m = s.match(/([A-Z][a-z]{2})?\s*(\d{4})?/);
    return { year: m?.[2] ? Number(m[2]) : (fallbackYear ?? FROM), month: m?.[1] ? MONTHS.indexOf(m[1]) : null };
  };
  const end = read(parts[parts.length - 1]);
  const start = parts.length > 1 ? read(parts[0], end.year) : end;
  // "Nov - Feb 2025": a start month after the end month belongs to the year before.
  const startHasYear = parts.length > 1 && /\d{4}/.test(parts[0]);
  if (!startHasYear && start !== end && start.month !== null && end.month !== null && start.month > end.month) start.year -= 1;
  const s = (start.year - FROM) * 12 + (start.month ?? 0);
  const e = (end.year - FROM) * 12 + (end.month ?? (parts.length > 1 ? 0 : 11)) + 1;
  return [s, Math.max(e, s + 1)];
}

// What the site shows: visible entries, most recent start first.
export const entries = timeline.filter((t) => !t.hidden && !t.side).sort((a, b) => span(b.period)[0] - span(a.period)[0]);
// Side jobs, shown small at the bottom of the Experience page.
export const sideJobs = timeline.filter((t) => t.side && !t.hidden);

// Where I've studied and worked, most recent first.
export const places = ["Shanghai University", "Ouisub", "TalTech", "Antoo", "Ubiq", "VivaTech", "Epitech", "B'Altech", "NEOMA Business School"];
