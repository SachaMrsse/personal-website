import { education, type Stop } from "@content/education";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { OrgMark } from "@/components/org-mark";
import { SectionPage, Subhead } from "@/components/section-page";
import { T, t } from "@/components/t";
import { period } from "@/lib/period";

export const metadata: Metadata = { title: "Education", description: "NEOMA Business School, Epitech, TalTech in Estonia and Shanghai University: business, technology and entrepreneurship.", alternates: { canonical: "/education" } };

const home = education.find((e) => e.main);
const others = education.filter((e) => !e.main);

// The home school first, set apart; then the other schools, most recent first. Every row links out.
export default function EducationPage() {
  return (
    <SectionPage
      path="/education"
      intro={{
        en: "Paris, Reims, Tallinn, Shanghai: business, technology and entrepreneurship, one city at a time.",
        fr: "Paris, Reims, Tallinn, Shanghai : commerce, technologie et entrepreneuriat, une ville après l'autre.",
        zh: "巴黎、兰斯、塔林、上海：商科、科技与创业，一座城市接着一座城市。",
      }}
    >
      {home && (
        <section aria-label="Home school" className="group border border-line bg-surface p-6 sm:p-10">
          <p className="label text-accent"><T en="Home school" fr="École d'origine" zh="母校" /></p>
          <div className="mt-6 grid gap-8 md:grid-cols-[auto_1fr] md:gap-10">
            <OrgMark name={home.school} logo={home.logo} className="size-20" />
            <School e={home} big />
          </div>
          {home.recommendation && (
            <figure className="mt-10 border-t border-line pt-8 md:ml-30">
              <Quote className="size-5 text-accent" aria-hidden />
              <blockquote className="mt-4 max-w-3xl text-lead tracking-tight text-pretty">{t(home.recommendation.quote)}</blockquote>
              <figcaption className="label mt-4 text-muted">{home.recommendation.author} · {t(home.recommendation.role)}</figcaption>
            </figure>
          )}
        </section>
      )}

      <Subhead><T en="Also studied at" fr="J'ai aussi étudié à" zh="其他求学经历" /></Subhead>
      <ol>
        {others.map((e) => (
          <li key={e.school} className="group grid gap-5 border-t border-line py-10 md:grid-cols-[10rem_1fr] md:gap-8">
            <div className="flex items-start gap-4 md:flex-col">
              <OrgMark name={e.school} logo={e.logo} className="size-14" />
              <p className="label pt-1 leading-relaxed text-muted">{t(period(e.period))}<br />{t(e.place)}</p>
            </div>
            <School e={e} />
          </li>
        ))}
      </ol>
    </SectionPage>
  );
}

function School({ e, big }: { e: Stop; big?: boolean }) {
  return (
    <div className="max-w-3xl">
      <h2 className={`display ${big ? "text-display-m" : "text-display-s"}`}>{e.school}</h2>
      {big && <p className="label mt-3 text-muted">{t(period(e.period))} · {t(e.place)}</p>}
      <p className="mt-2 text-lead tracking-tight text-accent">{t(e.program)}</p>
      <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-fg-2 marker:text-fg/30">
        {e.points.map((p) => (
          <li key={p.en}>{t(p)}</li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {e.links.map((l) =>
          l.href.startsWith("/") ? (
            <Link key={l.href} href={l.href} className="chip text-accent">
              {t(l.label)} <ArrowRight />
            </Link>
          ) : (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="chip">
              {t(l.label)} <ArrowUpRight />
            </a>
          ),
        )}
      </div>
    </div>
  );
}
