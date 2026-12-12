import { projects } from "@content/projects";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Metadata } from "next";
import { ProjectCover } from "@/components/project-cover";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Projects" };

// Most recent first. Each project: its picture, the facts, direct links, and the full case study on demand.
export default function ProjectsPage() {
  return (
    <SectionPage path="/projects" intro={{ en: "What I built, why, and what I did on it.", fr: "Ce que j'ai construit, pourquoi, et mon rôle." }}>
      <ol className="space-y-16">
        {projects.map((p, i) => (
          <li key={p.slug} id={p.slug} className="scroll-mt-24 grid gap-8 border border-line md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-0">
            <ProjectCover slug={p.slug} image={p.image} words={p.words} label={`${String(i + 1).padStart(2, "0")} · ${p.kicker}`} />

            <div className="flex flex-col px-5 pb-6 md:border-l md:border-line md:p-8">
              <p className="label text-muted">{p.year} · {p.role}</p>
              <h2 className="mt-3 display text-display-m">{p.title}</h2>
              <p className="mt-4 text-lead tracking-tight text-pretty text-fg-2">{p.summary}</p>
              {p.draft && <p className="label mt-3 text-accent">Case study in progress</p>}

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="chip">{s}</li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
                {p.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="chip text-fg">
                    {l.label} <ArrowUpRight />
                  </a>
                ))}
              </div>

              {!p.draft && (
                <details className="group mt-6 border-t border-line pt-4">
                  <summary className="label flex cursor-pointer list-none items-center justify-between text-muted transition-colors hover:text-fg [&::-webkit-details-marker]:hidden">
                    Read the case study
                    <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <div className="mt-5 space-y-6 leading-relaxed text-fg-2">
                    <p>{p.context}</p>
                    <Block title="Goals" items={p.objectives} />
                    <Block title="What I did" items={p.contribution} />
                    {p.results && <Block title="Results" items={p.results} />}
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

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="label mb-2 text-muted">{title}</h3>
      <ul className="space-y-1.5">
        {items.map((t) => (
          <li key={t} className="grid grid-cols-[1.25rem_1fr]">
            <span className="text-accent">→</span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
