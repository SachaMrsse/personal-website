import type { L } from "@/components/t";

// Books on my shelf, most recent first. `color` is the cover colour (a book cover, so a raw hex is fine here).

export type Book = {
  title: L;
  author: L;
  note?: L;
  color: string; // cover colour
};

export const books: Book[] = [
  {
    title: { en: "Meditations", fr: "Pensées pour moi-même", zh: "沉思录" },
    author: { en: "Marcus Aurelius", fr: "Marc Aurèle", zh: "马可·奥勒留" },
    note: { en: "The one I always come back to.", fr: "Celui auquel je reviens toujours.", zh: "我总会一读再读的一本书。" },
    color: "#1b2540",
  },
  {
    title: { en: "Dune", fr: "Dune", zh: "沙丘" },
    author: { en: "Frank Herbert", fr: "Frank Herbert", zh: "弗兰克·赫伯特" },
    note: { en: "The books, and Denis Villeneuve's films.", fr: "Les livres, et les films de Denis Villeneuve.", zh: "原著小说，以及丹尼斯·维伦纽瓦执导的电影。" },
    color: "#c49a5a",
  },
];
