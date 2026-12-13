import { education } from "@content/education";
import { entries } from "@content/experience";
import { likes } from "@content/likes";
import { projects } from "@content/projects";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionHead } from "./section-head";
import { type L, T, t } from "./t";
import { num, sections } from "@/lib/sections";

// One real figure per section, counted from content/.
const figures: Record<string, { value: number; unit: L } | undefined> = {
  "/experience": { value: entries.filter((e) => e.kind === "work").length, unit: { en: "roles", fr: "postes", zh: "段工作" } },
  "/education": { value: new Set(education.map((e) => e.school)).size, unit: { en: "schools", fr: "écoles", zh: "所学校" } },
  "/projects": { value: projects.length, unit: { en: "projects", fr: "projets", zh: "个项目" } },
  "/likes": { value: likes.length, unit: { en: "topics", fr: "sujets", zh: "个主题" } },
};

// The five parts of the site, as a data table.
export function SectionIndex({ n }: { n: string }) {
  return (
    <section aria-label="Index" className="border-b border-line">
      <SectionHead n={n} label={<T en="Explore" fr="Explorer" zh="浏览" />} note={`${sections.length} sections`} />
      <ol className="frame">
        {sections.map((s, i) => {
          const f = figures[s.href];
          return (
            <li key={s.href} className="border-b border-line last:border-b-0">
              <Link href={s.href} className="gutter group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-surface md:grid-cols-[16rem_1fr_1fr_8rem_auto] md:gap-8">
                <span className="label text-muted group-hover:text-accent">{num(i)}</span>
                <span className="display text-display-s">{t(s.label)}</span>
                <span className="hidden text-body text-muted md:block">{t(s.blurb)}</span>
                <span className="label hidden text-right text-muted md:block">
                  {f && <><span className="text-fg tabular-nums">{String(f.value).padStart(2, "0")}</span> {t(f.unit)}</>}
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
