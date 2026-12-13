import { entries, highlights, places, sideJobs, type TimelineItem } from "@content/experience";
import { profile } from "@content/profile";
import { projects } from "@content/projects";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CountUp } from "@/components/count-up";
import { OrgMark } from "@/components/org-mark";
import { SectionPage, Subhead } from "@/components/section-page";
import { T, t } from "@/components/t";
import { period } from "@/lib/period";

export const metadata: Metadata = { title: "Experience", description: "Roles, a hackathon and events: three years in startups and small companies, plus Antoo, the startup I co-founded.", alternates: { canonical: "/experience" } };

// Most recent first, like a CV.
// Roles, plus the events worth a full card (the hackathon); the smaller events are listed below.
const roles = entries.filter((t) => t.kind === "work" || t.featured);
const milestones = entries.filter((t) => t.kind === "milestone" && !t.next && !t.featured);
const next = entries.find((t) => t.next);

export default function ExperiencePage() {
  return (
    <SectionPage
      path="/experience"
      intro={{
        en: "Three years in French startups and small companies, plus one of my own. I'm usually the person between customers, product and data: the one who listens, puts structure on it, and ships.",
        fr: "Trois ans dans des startups et petites entreprises françaises, plus la mienne. Je suis souvent la personne entre les clients, le produit et la data : celle qui écoute, structure, et livre.",
        zh: "在法国初创公司和中小企业工作了三年，还创办过自己的公司。我通常处在客户、产品和数据之间：倾听需求，理清思路，然后落地执行。",
      }}
    >
      {/* where I've been: names set in type, scrolling slowly */}
      <section aria-labelledby="where" className="-mx-5 -mt-16 overflow-hidden border-b border-line py-5 sm:-mx-8 lg:-mt-20">
        <h2 id="where" className="label mb-4 px-5 text-muted sm:px-8"><T en="Where I've studied & worked" fr="Où j'ai étudié et travaillé" zh="我学习和工作过的地方" /></h2>
        <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max motion-safe:animate-[marquee_40s_linear_infinite]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {places.map((p) => (
                <li key={p} className="flex items-center gap-8 px-4 display text-display-s whitespace-nowrap text-fg-2">
                  {p}
                  <span className="size-1.5 bg-accent" />
                </li>
              ))}
            </ul>
          ))}
        </div>
        </div>
      </section>

      {/* real figures, counted up on scroll */}
      <section aria-label="In numbers" className="mt-16 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
        {highlights.map((h) => (
          <div key={h.label.en} className="bg-surface p-6">
            <p className="display text-display-m text-fg">
              <CountUp value={h.value} prefix={h.prefix} suffix={h.suffix} />
            </p>
            <p className="mt-3 leading-snug text-fg-2">{t(h.label)}</p>
            <p className="label mt-2 text-accent">{h.org}</p>
          </div>
        ))}
      </section>

      {next && (
        <section className="mt-16 flex flex-col gap-4 border-l-4 border-blue bg-surface p-8 text-fg md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-muted"><T en="Next" fr="La suite" zh="下一步" /> · {t(period(next.period))}</p>
            <p className="mt-3 max-w-xl display text-display-s">{next.points?.[0] && t(next.points[0])}</p>
          </div>
          <a href={`mailto:${profile.email}`} className="btn btn-primary w-fit shrink-0">
            <T en="Talk to me" fr="Parlons-en" zh="和我聊聊" /> <ArrowUpRight />
          </a>
        </section>
      )}

      <Subhead><T en="Roles & hackathons, most recent first" fr="Postes et hackathons, du plus récent au plus ancien" zh="工作与黑客松，按时间倒序" /></Subhead>
      {roles.map((r) => (
        <Role key={r.org + r.period} r={r} />
      ))}

      <Subhead><T en="Events" fr="Événements" zh="活动" /></Subhead>
      <ul>
        {milestones.map((m) => (
          <SmallItem key={m.title.en} m={m} />
        ))}
      </ul>

      {sideJobs.length > 0 && (
        <>
          <Subhead><T en="On the side" fr="À côté" zh="其他经历" /></Subhead>
          <ul>
            {sideJobs.map((m) => (
              <SmallItem key={m.title.en} m={m} />
            ))}
          </ul>
        </>
      )}
    </SectionPage>
  );
}

// An event or a side job: one line, smaller than a role.
function SmallItem({ m }: { m: TimelineItem }) {
  return (
<li className="group grid gap-3 border-t border-line py-6 md:grid-cols-[10rem_1fr_auto] md:gap-8">
          <div className="flex items-center gap-3 md:items-start">
            <OrgMark name={m.org} logo={m.logo} className="size-9" />
            <span className="label text-muted md:pt-1">{t(period(m.period))}</span>
          </div>
          <div>
            <p className="text-lead tracking-tight">
              {t(m.title)}{" "}
              <span className="text-muted">
                ·{" "}
                {m.url ? (
                  <a href={m.url} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">
                    {m.org} <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  m.org
                )}
              </span>
            </p>
            {m.points?.map((p) => <p key={p.en} className="mt-1 text-fg-2">{t(p)}</p>)}
            {m.links && (
              <div className="mt-3 flex flex-wrap gap-2">
                {m.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="chip">
                    {t(l.label)} <ArrowUpRight />
                  </a>
                ))}
              </div>
            )}
          </div>
          <span className="label text-muted md:pt-1">{t(m.place)}</span>
        </li>
  );
}

// One role: monogram, title, what the place is, what I did, tags and links.
function Role({ r }: { r: TimelineItem }) {
  const study = r.caseStudy && projects.find((p) => p.slug === r.caseStudy);
  return (
    <article className="group grid gap-5 border-t border-line py-10 md:grid-cols-[10rem_1fr] md:gap-8">
      <div className="flex items-start gap-4 md:flex-col">
        <OrgMark name={r.org} logo={r.logo} className="size-14" />
        {/* date and place always in the same spot, whatever the title's length */}
        <p className="label pt-1 leading-relaxed text-muted">{t(period(r.period))}<br />{t(r.place)}</p>
      </div>
      <div className="max-w-3xl">
        <h3 className="display text-display-s">{t(r.title)}</h3>
        <p className="mt-1 text-lead tracking-tight text-accent">
          {r.url ? <a href={r.url} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">{r.org} <ArrowUpRight className="size-4" /></a> : r.org}
        </p>
        {r.summary && <p className="mt-3 text-body-l text-fg-2">{t(r.summary)}</p>}
        {r.points && (
          <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-fg-2 marker:text-fg/30">
            {r.points.map((p) => (
              <li key={p.en}>{t(p)}</li>
            ))}
          </ul>
        )}
        {r.tags && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {r.tags.map((tag) => (
              <li key={tag.en} className="chip">{t(tag)}</li>
            ))}
          </ul>
        )}
        {(study || r.links) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {study && (
              <Link href={`/projects#${study.slug}`} className="chip text-accent">
                <T en="Case study" fr="Étude de cas" zh="案例分析" /> <ArrowRight />
              </Link>
            )}
            {r.links?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="chip">
                {t(l.label)} <ArrowUpRight />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
