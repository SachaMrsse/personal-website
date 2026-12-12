// Books on my shelf, most recent first. `color` is the cover colour (a book cover, so a raw hex is fine here).
// TODO(Sacha): add the other books you have read.

export type Book = {
  title: string;
  author: string;
  note?: string;
  color: string; // cover colour
};

export const books: Book[] = [
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    note: "Pensées pour moi-même. The one I always come back to.",
    color: "#1b2540",
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    note: "The books, and Denis Villeneuve's films.",
    color: "#c49a5a",
  },
];
