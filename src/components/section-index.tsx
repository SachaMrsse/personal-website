import { education } from "@content/education";
import { entries } from "@content/experience";
import { likes } from "@content/likes";
import { projects } from "@content/projects";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionHead } from "./section-head";
import { T } from "./t";
import { num, sections } from "@/lib/sections";

// One real figure per section, counted from content/.
const figures: Record<string, { value: number; en: string; fr: string } | undefined> = {
  "/experience": { value: entries.filter((t) => t.kind === "work").length, en: "roles", fr: "postes" },
  "/education": { value: new Set(education.map((e) => e.school)).size, en: "schools", fr: "écoles" },
  "/projects": { value: projects.length, en: "projects", fr: "projets" },
  "/likes": { value: likes.length, en: "topics", fr: "sujets" },
};

// The five parts of the site, as a data table.
export function SectionIndex({ n }: { n: string }) {
  return (
    <section aria-label="Index" className="border-b border-line">
      <SectionHead n={n} label={<T en="Explore" fr="Explorer" />} note={`${sections.length} sections`} />
      <ol className="frame">
        {sections.map((s, i) => {
          const f = figures[s.href];
          return (
            <li key={s.href} className="border-b border-line last:border-b-0">
              <Link href={s.href} className="gutter group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-surface md:grid-cols-[16rem_1fr_1fr_8rem_auto] md:gap-8">
                <span className="label text-muted group-hover:text-accent">{num(i)}</span>
                <span className="display text-display-s"><T en={s.label} fr={s.labelFr} /></span>
                <span className="hidden text-body text-muted md:block"><T en={s.blurb} fr={s.blurbFr} /></span>
                <span className="label hidden text-right text-muted md:block">
                  {f && <><span className="text-fg tabular-nums">{String(f.value).padStart(2, "0")}</span> <T en={f.en} fr={f.fr} /></>}
                </span>
                <ArrowUpRight className="size-5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
