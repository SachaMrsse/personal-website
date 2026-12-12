import { chapters } from "@content/story";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHead } from "./section-head";
import { T } from "./t";

const n = (i: number) => String(i + 1).padStart(2, "0");
// Placeholders help while writing; a visitor only sees chapters that have a title.
const shown = process.env.NODE_ENV === "production" ? chapters.filter((c) => c.title.en) : chapters;
export const hasStory = shown.length > 0;

// The story: a sticky table of contents on the left, the chapters on the right.
export function Story() {
  if (!hasStory) return null;
  return (
    <section id="story" aria-label="Story" className="border-b border-line">
      <SectionHead n="A" label={<T en="The story" fr="L'histoire" />} note={<T en={`${shown.length} chapters`} fr={`${shown.length} chapitres`} />} />
      <div className="frame md:grid md:grid-cols-[16rem_1fr]">
        <nav aria-label="Chapters" className="hidden border-r border-line md:block">
          <ol className="sticky top-14 py-8">
            {shown.map((c, i) => (
              <li key={c.category.en}>
                <a href={`#chapter-${i + 1}`} className="gutter label flex gap-3 py-1.5 text-muted transition-colors hover:text-fg">
                  <span className="text-fg/40">{n(i)}</span> <T en={c.category.en} fr={c.category.fr} />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ol>
          {shown.map((c, i) => (
            <li key={c.category.en} id={`chapter-${i + 1}`} className="gutter scroll-mt-14 border-b border-line py-10 last:border-b-0">
              <p className="label text-accent">
                {n(i)} · <T en={c.category.en} fr={c.category.fr} />
              </p>
              <h2 className="display mt-3 text-display-s">
                {c.title.en ? <T en={c.title.en} fr={c.title.fr || c.title.en} /> : <span className="text-fg/20"><T en="Title to write" fr="Titre à écrire" /></span>}
              </h2>
              {c.body.en ? (
                <p className="mt-4 max-w-2xl text-body-l text-fg-2">
                  <T en={c.body.en} fr={c.body.fr || c.body.en} />
                </p>
              ) : (
                <p className="mt-4 h-px max-w-2xl bg-[repeating-linear-gradient(90deg,var(--line)_0_6px,transparent_6px_12px)]" aria-hidden />
              )}
              {c.href && (
                <Link href={c.href} className="label mt-6 inline-flex items-center gap-2 text-fg transition-colors hover:text-accent">
                  <T en="Open" fr="Ouvrir" /> <ArrowRight className="size-3.5" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
