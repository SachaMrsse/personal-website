// The five pages of the site, in order (EN + FR). Used by the header, the home index and the page shell.
export const sections = [
  { href: "/experience", label: "Experience", labelFr: "Expériences", blurb: "Three years in startups and small companies in France.", blurbFr: "Trois ans en startups et petites entreprises en France." },
  { href: "/education", label: "Education", labelFr: "Études", blurb: "Paris, Tallinn, Reims, Shanghai.", blurbFr: "Paris, Tallinn, Reims, Shanghai." },
  { href: "/projects", label: "Projects", labelFr: "Projets", blurb: "Antoo, automations, dashboards, and this website.", blurbFr: "Antoo, automatisations, tableaux de bord, et ce site." },
  { href: "/likes", label: "What I like", labelFr: "Ce que j'aime", blurb: "Nature, travel, chess, poker, venture capital, learning.", blurbFr: "La nature, les voyages, les échecs, le poker, le capital-risque, apprendre." },
  { href: "/about", label: "About", labelFr: "À propos", blurb: "Books, travel, and the rest of me.", blurbFr: "Livres, voyages, et le reste." },
];

export const num = (i: number) => String(i + 1).padStart(2, "0");
