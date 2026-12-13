import { projects } from "@content/projects";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Metadata } from "next";
import { ProjectCover } from "@/components/project-cover";
import type { ReactNode } from "react";
import { SectionPage } from "@/components/section-page";
import { type L, T, t } from "@/components/t";

export const metadata: Metadata = { title: "Projects", description: "Case studies: Antoo, an AI agents hackathon in Shenzhen, a funding data pipeline, KPI dashboards and this website.", alternates: { canonical: "/projects" } };

// Most recent first. Each project: its picture, the facts, direct links, and the full case study on demand.
export default function ProjectsPage() {
  return (
    <SectionPage path="/projects" intro={{ en: "What I built, why, and what I did on it.", fr: "Ce que j'ai construit, pourquoi, et mon rôle.", zh: "我做过的项目、为什么做，以及我在其中的角色。" }}>
      <ol className="space-y-16">
        {projects.map((p, i) => (
          <li key={p.slug} id={p.slug} className="scroll-mt-24 grid gap-8 border border-line md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-0">
            <ProjectCover slug={p.slug} image={p.image} words={p.words} label={<>{String(i + 1).padStart(2, "0")} · {t(p.kicker)}</>} />

            <div className="flex flex-col px-5 pb-6 md:border-l md:border-line md:p-8">
              <p className="label text-muted">{p.year} · {t(p.role)}</p>
              <h2 className="mt-3 display text-display-m">{t(p.title)}</h2>
              <p className="mt-4 text-lead tracking-tight text-pretty text-fg-2">{t(p.summary)}</p>
              {p.draft && <p className="label mt-3 text-accent"><T en="Case study in progress" fr="Étude de cas en cours" zh="案例整理中" /></p>}

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s.en} className="chip">{t(s)}</li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
                {p.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="chip text-fg">
                    {t(l.label)} <ArrowUpRight />
                  </a>
                ))}
              </div>

              {!p.draft && (
                <details className="group mt-6 border-t border-line pt-4">
                  <summary className="label flex cursor-pointer list-none items-center justify-between text-muted transition-colors hover:text-fg [&::-webkit-details-marker]:hidden">
                    <T en="Read the case study" fr="Lire l'étude de cas" zh="阅读案例" />
                    <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <div className="mt-5 space-y-6 leading-relaxed text-fg-2">
                    <p>{t(p.context)}</p>
                    <Block title={<T en="Goals" fr="Objectifs" zh="目标" />} items={p.objectives} />
                    <Block title={<T en="What I did" fr="Ce que j'ai fait" zh="我的工作" />} items={p.contribution} />
                    {p.results && <Block title={<T en="Results" fr="Résultats" zh="成果" />} items={p.results} />}
                  </div>
                </details>
              )}
            </div>
          </li>
        ))}
      </ol>
    </SectionPage>
  );
}

function Block({ title, items }: { title: ReactNode; items: L[] }) {
  return (
    <div>
      <h3 className="label mb-2 text-muted">{title}</h3>
      <ul className="list-disc space-y-1.5 pl-5 marker:text-fg/30">
        {items.map((item) => (
          <li key={item.en}>{t(item)}</li>
        ))}
      </ul>
    </div>
  );
}
