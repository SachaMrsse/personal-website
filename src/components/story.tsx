import { chapters } from "@content/story";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHead } from "./section-head";
import { type L, T, t } from "./t";

const n = (i: number) => String(i + 1).padStart(2, "0");
// While a chapter is being written, a missing translation falls back to the English text.
const withFallback = (l: L): L => ({ en: l.en, fr: l.fr || l.en, zh: l.zh || l.en });
// Placeholders help while writing; a visitor only sees chapters that have a title.
const shown = process.env.NODE_ENV === "production" ? chapters.filter((c) => c.title.en) : chapters;
export const hasStory = shown.length > 0;

// The story: a sticky table of contents on the left, the chapters on the right.
export function Story() {
  if (!hasStory) return null;
  return (
    <section id="story" aria-label="Story" className="border-b border-line">
      <SectionHead n="A" label={<T en="The story" fr="L'histoire" zh="我的故事" />} note={<T en={`${shown.length} chapters`} fr={`${shown.length} chapitres`} zh={`${shown.length} 个章节`} />} />
      <div className="frame md:grid md:grid-cols-[16rem_1fr]">
        <nav aria-label="Chapters" className="hidden border-r border-line md:block">
          <ol className="sticky top-14 py-8">
            {shown.map((c, i) => (
              <li key={c.category.en}>
                <a href={`#chapter-${i + 1}`} className="gutter label flex gap-3 py-1.5 text-muted transition-colors hover:text-fg">
                  <span className="text-fg/40">{n(i)}</span> {t(c.category)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ol>
          {shown.map((c, i) => (
            <li key={c.category.en} id={`chapter-${i + 1}`} className="gutter scroll-mt-14 border-b border-line py-10 last:border-b-0">
              <p className="label text-accent">
                {n(i)} · {t(c.category)}
              </p>
              <h2 className="display mt-3 text-display-s">
                {c.title.en ? t(withFallback(c.title)) : <span className="text-fg/20"><T en="Title to write" fr="Titre à écrire" zh="标题待写" /></span>}
              </h2>
              {c.body.en ? (
                <p className="mt-4 max-w-2xl text-body-l text-fg-2">
                  {t(withFallback(c.body))}
                </p>
              ) : (
                <p className="mt-4 h-px max-w-2xl bg-[repeating-linear-gradient(90deg,var(--line)_0_6px,transparent_6px_12px)]" aria-hidden />
              )}
              {c.href && (
                <Link href={c.href} className="label mt-6 inline-flex items-center gap-2 text-fg transition-colors hover:text-accent">
                  <T en="Open" fr="Ouvrir" zh="打开" /> <ArrowRight className="size-3.5" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
