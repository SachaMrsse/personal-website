// What I like: one topic per row, opened on click. Every sentence comes from Sacha.
// TODO(Sacha): add the accounts you follow and the research you did, topic by topic (`follow`).

import type { L } from "@/components/t";

export type Like = {
  slug: string;
  title: L;
  line: L; // one sentence, shown closed
  body: L[]; // paragraphs, shown open
  frame: number; // which of the 23 frames illustrates it (1 to 23)
  facts: { label: L; value: L }[]; // the topic as data
  follow?: { label: string; href: string }[]; // accounts, sites, research
  funds?: boolean; // show the venture firms I follow
  companies?: boolean; // show the companies I like (content/companies.ts)
};

export const likes: Like[] = [
  {
    slug: "nature",
    title: { en: "Nature & landscapes", fr: "La nature et les paysages" },
    line: { en: "The beauty of a landscape, wherever it is.", fr: "La beauté d'un paysage, où qu'il soit." },
    body: [{ en: "I love nature and the beauty of landscapes.", fr: "J'aime la nature et la beauté des paysages." }],
    frame: 19,
    facts: [{ label: { en: "What", fr: "Quoi" }, value: { en: "Landscapes, hiking", fr: "Paysages, randonnée" } }],
  },
  {
    slug: "travel",
    title: { en: "Travel & cultures", fr: "Les voyages et les cultures" },
    line: { en: "Paris, Reims, Tallinn, Shanghai, and the next ones.", fr: "Paris, Reims, Tallinn, Shanghai, et les suivantes." },
    body: [
      {
        en: "I love travelling and discovering different cultures. My studies took me from France to Estonia and to China.",
        fr: "J'aime voyager et découvrir d'autres cultures. Mes études m'ont emmené de la France à l'Estonie puis en Chine.",
      },
    ],
    frame: 7,
    facts: [
      { label: { en: "Lived in", fr: "J'ai vécu en" }, value: { en: "France, Estonia, China", fr: "France, Estonie, Chine" } },
      { label: { en: "Citizen", fr: "Nationalités" }, value: { en: "France & New Zealand", fr: "France & Nouvelle-Zélande" } },
      { label: { en: "Languages", fr: "Langues" }, value: { en: "French, English, Mandarin (beginner)", fr: "Français, anglais, mandarin (débutant)" } },
    ],
  },
  {
    slug: "chess",
    title: { en: "Chess", fr: "Les échecs" },
    line: { en: "Learned when my body couldn't keep up, so my mind did.", fr: "Appris quand mon corps ne suivait plus, alors ma tête a pris le relais." },
    body: [
      {
        en: "As a child I spent two years in hospital. When I came out, football was no longer possible, so my parents signed me up for a youth chess club, where I played for two years to train my brain while my body caught up.",
        fr: "Enfant, j'ai été hospitalisé pendant deux ans. À la sortie, le foot n'était plus possible, alors mes parents m'ont inscrit dans un club d'échecs pour jeunes, où j'ai joué deux ans pour entraîner mon cerveau pendant que mon corps récupérait.",
      },
      { en: "I've slowly picked it back up, on chess.com.", fr: "J'ai doucement repris, sur chess.com." },
    ],
    frame: 3,
    facts: [
      { label: { en: "Started", fr: "Début" }, value: { en: "Youth chess club, 2 years", fr: "Club d'échecs jeunes, 2 ans" } },
      { label: { en: "Why", fr: "Pourquoi" }, value: { en: "To train my brain after hospital", fr: "Entraîner mon cerveau après l'hôpital" } },
      { label: { en: "Now", fr: "Aujourd'hui" }, value: { en: "chess.com", fr: "chess.com" } },
    ],
  },
  {
    slug: "poker",
    title: { en: "Poker, for fun", fr: "Le poker, pour le plaisir" },
    line: { en: "Recreational, never at the casino.", fr: "Récréatif, jamais au casino." },
    body: [
      {
        en: "I play recreational poker, not for big money at a casino. What I like: taking risks and getting rewarded, losing, bluffing and getting bluffed, playing the maths and playing the feel, reading the people around the table.",
        fr: "Je joue au poker de façon récréative, pas pour dépenser de grosses sommes au casino. Ce que j'aime : prendre des risques et être récompensé, perdre, bluffer et me faire bluffer, jouer les probabilités et le ressenti, lire les gens autour de la table.",
      },
    ],
    frame: 22,
    facts: [
      { label: { en: "Style", fr: "Style" }, value: { en: "Recreational", fr: "Récréatif" } },
      { label: { en: "Not", fr: "Jamais" }, value: { en: "Big money, casinos", fr: "Grosses sommes, casinos" } },
      { label: { en: "Skills", fr: "Compétences" }, value: { en: "Probabilities, risk, reading people", fr: "Probabilités, risque, lire les gens" } },
    ],
  },
  {
    slug: "venture",
    title: { en: "Finance, VC & startups", fr: "La finance, le VC et les startups" },
    line: { en: "Next: an MSc in Finance, to invest.", fr: "Prochaine étape : un MSc in Finance, pour investir." },
    body: [
      {
        en: "My goal is an MSc in Finance at one of the best schools, to specialise in investment and management: venture capital, private equity, M&A and wealth management.",
        fr: "Mon objectif est un MSc in Finance dans l'une des meilleures écoles, pour me spécialiser en investissement et en gestion : capital-risque, private equity, M&A et gestion de patrimoine.",
      },
      {
        en: "Having co-founded Antoo, I pay as much attention to the questions investors ask as to the pitch itself. These are the venture firms I follow. Independent notes: I am not affiliated with these firms and I am not an investor.",
        fr: "Après avoir co-fondé Antoo, je fais autant attention aux questions des investisseurs qu'au pitch lui-même. Voici les fonds que je suis. Notes indépendantes : je ne suis lié à aucun de ces fonds et je ne suis pas investisseur.",
      },
    ],
    frame: 12,
    facts: [
      { label: { en: "Goal", fr: "Objectif" }, value: { en: "MSc in Finance, top schools", fr: "MSc in Finance, meilleures écoles" } },
      { label: { en: "Target roles", fr: "Métiers visés" }, value: { en: "VC, PE, M&A, wealth management", fr: "VC, PE, M&A, gestion de patrimoine" } },
      { label: { en: "Built", fr: "Construit" }, value: { en: "Antoo, 2024 - 2026", fr: "Antoo, 2024 - 2026" } },
    ],
    funds: true,
    companies: true,
  },
  {
    slug: "learning",
    title: { en: "Learning new things", fr: "Apprendre de nouvelles choses" },
    line: { en: "Right now: AI and data, and more hackathons.", fr: "En ce moment : l'IA, la data, et plus de hackathons." },
    body: [
      {
        en: "I love learning new things. Right now I'm learning to use AI really well, its vocabulary and data, with the aim of becoming a data and AI scientist. This website is part of it.",
        fr: "J'adore apprendre de nouvelles choses. En ce moment, j'apprends à utiliser l'IA à la perfection, son vocabulaire et la data, avec l'objectif de devenir data et AI scientist. Ce site en fait partie.",
      },
      {
        en: "I want to take part in more hackathons and meet more people.",
        fr: "J'ai envie de participer à plus de hackathons et de rencontrer plus de monde.",
      },
    ],
    frame: 16,
    facts: [
      { label: { en: "Learning", fr: "J'apprends" }, value: { en: "AI, data, the vocabulary", fr: "L'IA, la data, le vocabulaire" } },
      { label: { en: "Aim", fr: "Objectif" }, value: { en: "Data & AI scientist", fr: "Data & AI scientist" } },
      { label: { en: "Last hackathon", fr: "Dernier hackathon" }, value: { en: "OpenClaw, Dec 2026", fr: "OpenClaw, déc. 2026" } },
    ],
    follow: [{ label: "OpenClaw hackathon", href: "/projects#openclaw" }],
  },
];
