import type { L } from "@/components/t";

// Who I am, in one place. Sources: CV (EN, 2027), LinkedIn profile and posts.

export const profile = {
  name: "Sacha Mairesse",
  shortName: "Sacha",
  role: "Final-year student, looking for an end-of-studies internship",
  location: "Paris, now in Shanghai",
  keyFacts: [
    { label: { en: "Studying", fr: "Études", zh: "学业" }, value: { en: "Master in Tech & Management, NEOMA", fr: "Master Tech & Management, NEOMA", zh: "NEOMA 科技与管理硕士" }, href: "https://neoma-bs.com/programmes/tema" },
    { label: { en: "Exchange", fr: "Échange", zh: "交换" }, value: { en: "Dual Master, Shanghai University", fr: "Double Master, Shanghai University", zh: "上海大学双硕士" }, href: "https://utseus.shu.edu.cn/en/Education_en/IE2_for_master.htm" },
    { label: { en: "Based in", fr: "Basé à", zh: "所在地" }, value: { en: "Paris, now in Shanghai", fr: "Paris, actuellement à Shanghai", zh: "巴黎，目前在上海" } },
    { label: { en: "Citizen", fr: "Nationalités", zh: "国籍" }, value: { en: "France & New Zealand", fr: "France & Nouvelle-Zélande", zh: "法国和新西兰" } },
  ],
  intro:
    "I'm Sacha, a final-year student who has spent three years in startups and small companies, including my own. I'm looking for an end-of-studies internship in a large company with real impact.",
  email: "sacha.mrsse@gmail.com",
  // Public CV (no phone number). Every "Download CV" link stays hidden while this is null:
  // drop the PDF at public/cv/sacha-mairesse-cv.pdf, then set the path "/cv/sacha-mairesse-cv.pdf".
  cv: null as string | null,
  links: {
    linkedin: "https://www.linkedin.com/in/sacha-mairesse",
    github: "https://github.com/SachaMrsse",
  },
};

// The About page: the path in four parts, a few figures, the facts. Hobbies live on the "What I like" page.
export const about: {
  lead: L;
  photo: number; // which moodboard frame illustrates the page (1 to 23)
  figures: { value: number; label: L }[];
  parts: { title: L; text: L }[];
  traits: { label: L; title: L; text: L }[];
  facts: { label: L; value: L }[];
} = {
  lead: {
    en: "My path hasn't been a straight line, and I like it that way.",
    fr: "Mon parcours n'a rien d'une ligne droite, et ça me va très bien.",
    zh: "我的路从来不是一条直线，而我很喜欢这样。",
  },
  photo: 7,
  figures: [
    { value: 3, label: { en: "years in startups", fr: "ans en startups", zh: "年初创公司经验" } },
    { value: 3, label: { en: "countries lived in", fr: "pays où j'ai vécu", zh: "个生活过的国家" } },
    { value: 4, label: { en: "schools", fr: "écoles", zh: "所学校" } },
    { value: 3, label: { en: "languages", fr: "langues", zh: "种语言" } },
  ],
  parts: [
    {
      title: { en: "Studies", fr: "Études", zh: "学业" },
      text: {
        en: "I'm finishing a Master of Technology Management at NEOMA Business School, on a dual degree at Shanghai University until January 2027. Before that came an Erasmus semester at TalTech in Estonia and a web development certificate at Epitech.",
        fr: "Je termine un Master en Technology Management à NEOMA Business School, en double diplôme à Shanghai University jusqu'en janvier 2027. Avant ça, un semestre Erasmus à TalTech en Estonie et un certificat de développement web à Epitech.",
        zh: "我正在 NEOMA 商学院完成科技管理硕士学业，目前在上海大学攻读双学位，直到 2027 年 1 月。在此之前，我曾在爱沙尼亚塔林理工大学（TalTech）进行伊拉斯谟交换学期，并在 Epitech 获得了网页开发证书。",
      },
    },
    {
      title: { en: "Work", fr: "Expériences", zh: "工作" },
      text: {
        en: "For three years I've worked in startups and small companies in France, always somewhere between customers, product and data: managing client accounts at an AI SaaS, rebuilding a company's accounting records into its first KPI dashboards, closing a B2B deal from a first LinkedIn message to signature.",
        fr: "Depuis trois ans, je travaille dans des startups et petites entreprises en France, toujours entre les clients, le produit et la data : gérer des comptes clients dans un SaaS d'IA, reconstruire la comptabilité d'une entreprise pour en tirer ses premiers tableaux de bord, conclure un deal B2B du premier message LinkedIn jusqu'à la signature.",
        zh: "三年来，我一直在法国的初创公司和中小企业工作，始终处在客户、产品和数据之间：在一家人工智能 SaaS 公司管理客户账户；把一家公司的财务记录重新整理，做出它的第一批 KPI 看板；从第一条领英消息开始，一直跟进到签下一笔 B2B 订单。",
      },
    },
    {
      title: { en: "Founder", fr: "Fondateur", zh: "创业" },
      text: {
        en: "I also co-founded Antoo, a platform that helps entrepreneurs find the right co-founder. Having been on the founder side, I now pay as much attention to the questions investors ask as to the pitch itself.",
        fr: "J'ai aussi co-fondé Antoo, une plateforme qui aide les entrepreneurs à trouver le bon co-fondateur. Pour avoir été du côté des fondateurs, je fais aujourd'hui autant attention aux questions des investisseurs qu'au pitch lui-même.",
        zh: "我还联合创办了 Antoo，一个帮助创业者找到合适联合创始人的平台。正因为站在过创始人这一边，我现在对投资人提出的问题和路演本身同样重视。",
      },
    },
    {
      title: { en: "Next", fr: "La suite", zh: "下一步" },
      text: {
        en: "Next step: a 6-month end-of-studies internship from early 2027, in tech or in finance, venture capital above all. Then an MSc in Finance. In the meantime, I'm teaching myself the foundations of computer science and AI engineering, because I love it.",
        fr: "Prochaine étape : un stage de fin d'études de 6 mois dès le début de 2027, dans la tech ou la finance, le capital-risque avant tout. Puis un MSc in Finance. En attendant, j'apprends seul les bases de l'informatique et de l'ingénierie IA, parce que j'adore ça.",
        zh: "下一步：从 2027 年初开始，完成一份 6 个月的毕业实习，方向是科技或金融，首选风险投资。之后攻读金融硕士。在此期间，我在自学计算机科学和人工智能工程的基础知识，因为我真的很喜欢。",
      },
    },
  ],
  traits: [
    {
      label: { en: "Strength", fr: "Qualité", zh: "优点" },
      title: { en: "Effort and resilience", fr: "L'effort et la résilience", zh: "努力与韧性" },
      text: {
        en: "At 11, I spent two years in hospital and in a rehabilitation centre. Getting through it took effort every day, and it taught me resilience. I still rely on both.",
        fr: "À 11 ans, j'ai passé deux ans à l'hôpital et en centre de rééducation. Il a fallu de l'effort chaque jour pour m'en sortir, et ça m'a appris la résilience. Je m'appuie encore sur les deux.",
        zh: "11 岁时，我在医院和康复中心度过了两年。走出来需要每天的努力，也让我学会了坚韧。直到今天，我依然靠着这两点前进。",
      },
    },
    {
      label: { en: "Weakness", fr: "Défaut", zh: "缺点" },
      title: { en: "Always one more improvement", fr: "Toujours une amélioration de plus", zh: "总想再改进一点" },
      text: {
        en: "I keep wanting to improve things, again and again, when sometimes the right move is to ship and listen to the feedback. I'm learning to put things out sooner.",
        fr: "Je cherche toujours à améliorer, encore et encore, alors que parfois il faut simplement envoyer et écouter les retours. J'apprends à lancer plus tôt.",
        zh: "我总想一遍又一遍地改进，而有时候更好的做法是直接发布，然后倾听反馈。我正在学着更早地把东西推出去。",
      },
    },
  ],
  facts: [
    { label: { en: "Based in", fr: "Basé à", zh: "所在地" }, value: { en: "Paris, now in Shanghai", fr: "Paris, actuellement à Shanghai", zh: "巴黎，目前在上海" } },
    { label: { en: "Citizen", fr: "Nationalités", zh: "国籍" }, value: { en: "France & New Zealand", fr: "France & Nouvelle-Zélande", zh: "法国和新西兰" } },
    { label: { en: "Languages", fr: "Langues", zh: "语言" }, value: { en: "French, English, Mandarin (beginner)", fr: "Français, anglais, mandarin (débutant)", zh: "法语、英语、中文（初学）" } },
    { label: { en: "Reading", fr: "Lectures", zh: "阅读" }, value: { en: "History & geopolitics", fr: "Histoire et géopolitique", zh: "历史与地缘政治" } },
    { label: { en: "Learning", fr: "J'apprends", zh: "正在学习" }, value: { en: "Computer science & AI engineering, on my own", fr: "Informatique et ingénierie IA, en autodidacte", zh: "自学计算机科学与人工智能工程" } },
  ],
};
