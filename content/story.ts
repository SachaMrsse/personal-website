// The story on the home page: one chapter per category, in English and French.
// While a title is empty, the chapter only shows (as a placeholder) in development.
type L = { en: string; fr: string };
const empty: L = { en: "", fr: "" };

export const chapters: { category: L; href?: string; title: L; body: L }[] = [
  { category: { en: "Who I am", fr: "Qui je suis" }, title: empty, body: empty },
  { category: { en: "Education", fr: "Études" }, href: "/education", title: empty, body: empty },
  { category: { en: "Experience", fr: "Expériences" }, href: "/experience", title: empty, body: empty },
  { category: { en: "Projects", fr: "Projets" }, href: "/projects", title: empty, body: empty },
  { category: { en: "What I like", fr: "Ce que j'aime" }, href: "/likes", title: empty, body: empty },
  { category: { en: "What's next", fr: "La suite" }, title: empty, body: empty },
];
