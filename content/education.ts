import type { L } from "@/components/t";

// Studies, newest first.

export type Stop = {
  period: string; // in English, shown in each language by lib/period.ts
  school: string;
  program: L;
  place: L;
  points: L[];
  logo: string; // tile in public/marks
  links: { label: L; href: string }[]; // programme page first; links starting with "/" stay on the site
  main?: boolean; // the home school, shown first and larger
  recommendation?: { quote: L; author: string; role: L };
};

export const education: Stop[] = [
  {
    period: "Sep 2026 - Jan 2027",
    school: "Shanghai University (UTSEUS)",
    logo: "/marks/shanghai.png",
    program: { en: "Dual Master's, Innovation & Entrepreneurship", fr: "Double Master, Innovation et Entrepreneuriat", zh: "创新与创业双硕士" },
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
        en: "Study trip to Shenzhen: InnovNext, Robot Valley, MuShenzhen and S-Tron, where I tried an exoskeleton. Then my first hackathon.",
        fr: "Voyage d'études à Shenzhen : InnovNext, Robot Valley, MuShenzhen et S-Tron, où j'ai testé un exosquelette. Puis mon premier hackathon.",
        zh: "深圳学习之旅：参访 InnovNext、机器人谷、MuShenzhen 和 S-Tron，在那里亲身体验了外骨骼。随后参加了我的第一场黑客松。",
      },
    ],
    links: [
      { label: { en: "Programme", fr: "Programme", zh: "项目介绍" }, href: "https://utseus.shu.edu.cn/en/Education_en/IE2_for_master.htm" },
      { label: { en: "See the OpenClaw hackathon", fr: "Voir le hackathon OpenClaw", zh: "查看 OpenClaw 黑客松" }, href: "/projects#openclaw" },
    ],
  },
  {
    period: "Feb - Jun 2025",
    school: "TalTech",
    logo: "/marks/taltech.png",
    program: { en: "Erasmus Exchange, Business & Management", fr: "Échange Erasmus, Business & Management", zh: "伊拉斯谟交换项目，商业与管理" },
    place: { en: "Tallinn, Estonia", fr: "Tallinn, Estonie", zh: "爱沙尼亚塔林" },
    points: [
      {
        en: "Financial modelling, money & financial institutions, entrepreneurship & business planning.",
        fr: "Modélisation financière, monnaie et institutions financières, entrepreneuriat et business plan.",
        zh: "财务建模、货币与金融机构、创业与商业计划。",
      },
      {
        en: "Featured in a TalTech news article on student founders, for Antoo.",
        fr: "Cité dans un article de TalTech sur les étudiants fondateurs, pour Antoo.",
        zh: "因 Antoo 被 TalTech 一篇关于学生创业者的报道收录。",
      },
    ],
    links: [
      { label: { en: "School", fr: "École", zh: "学校官网" }, href: "https://taltech.ee/en" },
      {
        label: { en: "TalTech article", fr: "Article TalTech", zh: "TalTech 报道" },
        href: "https://taltech.ee/en/news/startup-founders-and-future-builders-how-taltech-sbg-empowers-entrepreneurial-students",
      },
    ],
  },
  {
    period: "Sep 2023 - Jan 2024",
    school: "Epitech",
    logo: "/marks/epitech.png",
    program: { en: "Web Development Certificate", fr: "Certificat en développement web", zh: "网页开发证书" },
    place: { en: "Paris, France", fr: "Paris, France", zh: "法国巴黎" },
    points: [{ en: "HTML & CSS, SQL, PHP and JavaScript.", fr: "HTML et CSS, SQL, PHP et JavaScript.", zh: "HTML 与 CSS、SQL、PHP 和 JavaScript。" }],
    links: [{ label: { en: "School", fr: "École", zh: "学校官网" }, href: "https://www.epitech.eu" }],
  },
  {
    period: "Sep 2022 - Aug 2027",
    school: "NEOMA Business School",
    logo: "/marks/neoma.png",
    program: { en: "Master in Technology Management (TEMA), M2", fr: "Master en Technology Management (TEMA), M2", zh: "科技管理硕士（TEMA），硕士二年级" },
    place: { en: "Paris, then Reims, France", fr: "Paris, puis Reims, France", zh: "法国巴黎，后至兰斯" },
    points: [
      {
        en: "My home school. Now in M2, the final year; the degree is equivalent to the Grande École programme (PGE).",
        fr: "Mon école d'origine. Aujourd'hui en M2, la dernière année ; le diplôme est équivalent au Programme Grande École (PGE).",
        zh: "我的母校。目前就读硕士二年级，也就是最后一年；该学位等同于法国“大学校”项目（PGE）。",
      },
      {
        en: "Incubated Antoo at NEOMA StartupLab, the school's startup incubator.",
        fr: "Antoo incubé au NEOMA StartupLab, l'incubateur de l'école.",
        zh: "Antoo 入驻了学校的创业孵化器 NEOMA StartupLab。",
      },
      {
        en: "Digital Transformation track, SQL and Python electives. GPA 3.6/4.0.",
        fr: "Parcours Transformation digitale, options SQL et Python. GPA 3,6/4,0.",
        zh: "数字化转型方向，选修 SQL 和 Python。GPA 3.6/4.0。",
      },
    ],
    links: [
      { label: { en: "Programme", fr: "Programme", zh: "项目介绍" }, href: "https://neoma-bs.com/programmes/tema" },
      { label: { en: "Antoo, incubated at NEOMA StartupLab", fr: "Antoo, incubé au NEOMA StartupLab", zh: "Antoo，入驻 NEOMA StartupLab" }, href: "https://startuplab.neoma-bs.fr/fr/" },
      { label: { en: "See the Antoo project", fr: "Voir le projet Antoo", zh: "查看 Antoo 项目" }, href: "/projects#antoo" },
    ],
    main: true,
  },
];
