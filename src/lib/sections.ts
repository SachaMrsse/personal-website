import type { L } from "@/components/t";

// The five pages of the site, in order. Used by the header, the home index and the page shell.
export const sections: { href: string; label: L; blurb: L }[] = [
  {
    href: "/experience",
    label: { en: "Experience", fr: "Expériences", zh: "经历" },
    blurb: { en: "Three years in startups and small companies in France.", fr: "Trois ans en startups et petites entreprises en France.", zh: "在法国的初创公司和中小企业工作了三年。" },
  },
  {
    href: "/education",
    label: { en: "Education", fr: "Études", zh: "教育" },
    blurb: { en: "Paris, Reims, Tallinn, Shanghai.", fr: "Paris, Reims, Tallinn, Shanghai.", zh: "巴黎、兰斯、塔林、上海。" },
  },
  {
    href: "/projects",
    label: { en: "Projects", fr: "Projets", zh: "项目" },
    blurb: { en: "Antoo, automations, dashboards, and this website.", fr: "Antoo, automatisations, tableaux de bord, et ce site.", zh: "Antoo、自动化流程、数据看板，以及这个网站。" },
  },
  {
    href: "/likes",
    label: { en: "What I like", fr: "Ce que j'aime", zh: "我的爱好" },
    blurb: {
      en: "Nature, travel, chess, poker, venture capital, learning.",
      fr: "La nature, les voyages, les échecs, le poker, le capital-risque, apprendre.",
      zh: "自然、旅行、国际象棋、扑克、风险投资、学习新事物。",
    },
  },
  {
    href: "/about",
    label: { en: "About", fr: "À propos", zh: "关于我" },
    blurb: { en: "My path, one strength, one weakness, my books.", fr: "Mon parcours, une qualité, un défaut, mes livres.", zh: "我的经历、一个优点、一个缺点，还有我读的书。" },
  },
];

export const num = (i: number) => String(i + 1).padStart(2, "0");
