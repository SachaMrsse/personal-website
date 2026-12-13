"use client";

import { entries, FROM, span, type TimelineItem } from "@content/experience";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { period } from "@/lib/period";
import { T, t } from "./t";

const TO = 2028; // exclusive
const TOTAL = (TO - FROM) * 12;
const YEARS = Array.from({ length: TO - FROM }, (_, i) => FROM + i);
const COLOR = { work: "bg-blue", education: "bg-forest" } as const;

const noop = () => () => {};
const monthNow = () => {
  const d = new Date();
  return (d.getFullYear() - FROM) * 12 + d.getMonth() + 0.5;
};
const pct = (m: number) => `${(m / TOTAL) * 100}%`;

const NEXT_MONTHS = 6; // length of the open bar drawn for the next step

type Row = TimelineItem & { id: string; span: [number, number]; bars: [number, number][] };
// One row per role, degree or event, newest start first (like the rest of the site).
// A row can have several bars: NEOMA pauses while I am on exchange or in an internship.
const rows: Row[] = entries
  .map((t) => {
    const s = span(t.period);
    const bars = t.segments ? t.segments.map(span) : t.next ? [[s[0], s[0] + NEXT_MONTHS] as [number, number]] : [s];
    return { ...t, id: `${t.org}-${t.period}`, span: s, bars };
  })
  .sort((a, b) => b.span[0] - a.span[0] || b.span[1] - a.span[1]);

// The organisation's name, linked to its site when we have one.
function Org({ r }: { r: Row }) {
  if (r.next) return <T en="Next step" fr="Prochaine étape" zh="下一步" />;
  if (!r.url) return <>{r.org}</>;
  return (
    <a href={r.url} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">
      {r.org} <ArrowUpRight className="size-3.5 shrink-0" />
    </a>
  );
}

// Career as data: real dates from content/experience.ts, one line each, the period written next to its mark.
export function CareerChart() {
  const [active, setActive] = useState<string | null>(null);
  // Client only (null on the server), so the marker never shows a stale build date.
  const today = useSyncExternalStore(noop, monthNow, () => null);

  return (
    <div>
      <div className="label flex flex-wrap items-center gap-5 text-muted">
        <span className="flex items-center gap-2"><span className="h-2 w-4 bg-blue" /> <T en="Work" fr="Expérience" zh="工作" /></span>
        <span className="flex items-center gap-2"><span className="h-2 w-4 bg-forest" /> <T en="Education" fr="Études" zh="教育" /></span>
        <span className="flex items-center gap-2"><span className="size-2 rotate-45 bg-fg" /> <T en="Event" fr="Événement" zh="活动" /></span>
        <span className="flex items-center gap-2"><span className="h-3 w-px bg-lime" /> <T en="Today" fr="Aujourd'hui" zh="今天" /></span>
      </div>

      <div className="relative mt-6 grid grid-cols-[9rem_1fr] sm:grid-cols-[15rem_1fr]">
        {/* year axis, gridlines and today marker live in the plot column */}
        <div />
        <div className="relative h-6 border-b border-line">
          {YEARS.map((y) => (
            <span key={y} className="label absolute bottom-1.5 pl-1.5 text-muted" style={{ left: pct((y - FROM) * 12) }}>{y}</span>
          ))}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 left-[9rem] sm:left-[15rem]">
          {YEARS.map((y) => (
            <span key={y} className="absolute inset-y-0 w-px bg-line" style={{ left: pct((y - FROM) * 12) }} />
          ))}
          {today !== null && today < TOTAL && <span className="absolute inset-y-0 w-px bg-lime" style={{ left: pct(today) }} />}
        </div>

        {rows.map((r, i) => {
          const event = r.kind === "milestone" && !r.next;
          // Where to write the period: after the last bar, before the first one when it would run off the right edge,
          // or on the bar itself when one bar fills nearly the whole axis.
          const first = r.bars[0][0];
          const last = r.bars[r.bars.length - 1][1];
          const late = last / TOTAL > 0.72;
          const inside = late && first / TOTAL < 0.3;
          const dim = active && active !== r.id ? "opacity-35" : "";
          return (
            <div key={r.id} className="contents" onMouseEnter={() => setActive(r.id)} onMouseLeave={() => setActive(null)}>
              <div className={`min-w-0 border-b border-line py-2.5 pr-3 transition-opacity ${dim}`}>
                <p className="truncate text-small leading-tight"><Org r={r} /></p>
                <p className="truncate text-small leading-tight text-muted">{t(r.title)}</p>
              </div>
              <div className={`relative border-b border-line transition-opacity ${dim}`}>
                {event ? (
                  <span className="absolute top-1/2 -ml-[5px] block size-2.5 -translate-y-1/2 rotate-45 bg-fg" style={{ left: pct(r.span[0] + 0.5) }} />
                ) : (
                  r.bars.map(([s, e]) => (
                    <motion.span
                      key={s}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: "-15% 0px" }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                      className={`absolute top-1/2 block h-2.5 -translate-y-1/2 origin-left ${r.next ? "border border-dashed border-blue" : COLOR[r.kind as keyof typeof COLOR]}`}
                      style={{ left: pct(s), width: pct(e - s) }}
                    />
                  ))
                )}
                <span
                  className={`label absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap text-muted md:block ${inside ? "ml-3 bg-bg px-2" : late ? "pr-3" : "pl-3"}`}
                  style={inside ? { left: pct(first) } : late ? { right: `calc(100% - ${pct(first)})` } : { left: pct(event ? first + 0.5 : last) }}
                >
                  {t(period(r.period))}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <details className="mt-6">
        <summary className="label cursor-pointer text-muted hover:text-fg"><T en="View as table" fr="Voir en tableau" zh="以表格查看" /></summary>
        <table className="mt-4 w-full text-left text-small">
          <thead className="label text-muted">
            <tr>
              <th className="py-2 font-normal"><T en="Period" fr="Période" zh="时间" /></th>
              <th className="font-normal"><T en="Role" fr="Rôle" zh="职位" /></th>
              <th className="font-normal"><T en="Organisation" fr="Organisation" zh="机构" /></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-line">
                <td className="py-2 pr-4 whitespace-nowrap text-muted">{t(period(r.period))}</td>
                <td className="pr-4">{t(r.title)}</td>
                <td><Org r={r} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
