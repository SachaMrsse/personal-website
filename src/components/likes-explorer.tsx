"use client";

import type { Company } from "@content/companies";
import type { Fund } from "@content/funds";
import type { Like } from "@content/likes";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FRAMES } from "@/lib/frames";
import { num } from "@/lib/sections";
import { T, t } from "./t";

// What I like, as an explorer: the topics always visible on the left, the chosen one open on the right.
// The open topic lives in the URL hash (/likes#chess), so a topic can be shared.
export function LikesExplorer({ likes, funds, companies }: { likes: Like[]; funds: Fund[]; companies: Company[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const i = likes.findIndex((l) => `#${l.slug}` === window.location.hash);
      if (i >= 0) setActive(i);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [likes]);

  const open = (i: number, focus = false) => {
    setActive(i);
    history.replaceState(null, "", `#${likes[i].slug}`);
    if (focus) tabs.current[i]?.focus();
    // On small screens the panel sits below the list: bring it into view.
    if (!matchMedia("(min-width: 1024px)").matches) panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    open((active + step + likes.length) % likes.length, true);
  };

  const l = likes[active];

  return (
    <div className="grid border border-line lg:grid-cols-[22rem_1fr]">
      <div role="tablist" aria-orientation="vertical" aria-label="Topics" onKeyDown={onKey} className="border-b border-line lg:border-r lg:border-b-0">
        {likes.map((topic, i) => {
          const on = i === active;
          return (
            <button
              key={topic.slug}
              ref={(el) => void (tabs.current[i] = el)}
              id={`tab-${topic.slug}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="like-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => open(i)}
              className={`group grid w-full grid-cols-[2.25rem_1fr_auto] items-baseline gap-2 border-b border-line px-5 py-4 text-left transition-colors last:border-b-0 ${on ? "bg-surface" : "hover:bg-surface/60"}`}
            >
              <span className={`label ${on ? "text-accent" : "text-muted"}`}>{num(i)}</span>
              <span>
                <span className={`block text-body-l tracking-tight ${on ? "text-fg" : "text-fg-2"}`}>{t(topic.title)}</span>
                <span className="mt-0.5 block text-small text-muted">{t(topic.line)}</span>
              </span>
              <ArrowRight className={`size-4 self-center transition-all ${on ? "text-accent" : "text-muted opacity-0 group-hover:opacity-100"}`} aria-hidden />
            </button>
          );
        })}
      </div>

      <div ref={panel} id="like-panel" role="tabpanel" aria-labelledby={`tab-${l.slug}`} className="scroll-mt-20 p-5 sm:p-8 lg:p-10">
        <div key={l.slug} className="animate-[fade-up_0.45s_var(--ease-out-soft)] motion-reduce:animate-none">
        <p className="label text-accent">[{num(active)}]</p>
        <h2 className="mt-4 display text-display-m">{t(l.title)}</h2>
        <p className="mt-4 max-w-2xl text-body-l text-fg-2">{t(l.line)}</p>

        <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="relative aspect-[4/3] overflow-hidden bg-ink">
            <Image key={l.slug} src={FRAMES[l.frame - 1]} alt="" fill sizes="(min-width: 1280px) 30vw, 100vw" className="object-cover" />
          </div>
          <dl className="self-start border-t border-line">
            {l.facts.map((f) => (
              <div key={f.label.en} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-3">
                <dt className="label pt-0.5 text-muted">{t(f.label)}</dt>
                <dd className="text-body">{t(f.value)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8 max-w-3xl space-y-4 text-body-l text-fg-2">
          {l.body.map((p) => (
            <p key={p.en}>{t(p)}</p>
          ))}
        </div>

        {l.follow && l.follow.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {l.follow.map((f) =>
              f.href.startsWith("/") ? (
                <Link key={f.href} href={f.href} className="chip text-accent">{t(f.label)} <ArrowRight /></Link>
              ) : (
                <a key={f.href} href={f.href} target="_blank" rel="noreferrer" className="chip">{t(f.label)} <ArrowUpRight /></a>
              ),
            )}
          </div>
        )}

        {l.funds && (
          <Table title={<T en="Venture firms I follow" fr="Les fonds que je suis" zh="我关注的风险投资机构" />} note={<T en="Independent notes. Not affiliated, not an investor." fr="Notes indépendantes. Ni affilié, ni investisseur." zh="个人笔记，与这些机构无关，我也不是投资人。" />}>
            {funds.map((f) => (
              <tr key={f.slug} className="border-b border-line">
                <td className="py-3 pr-4 text-body">{f.name}</td>
                <td className="py-3 pr-4 text-small text-muted">{f.status === "published" ? <T en="Profile published" fr="Fiche publiée" zh="简介已发布" /> : <T en="Profile in progress" fr="Fiche en cours" zh="简介整理中" />}</td>
                <td className="py-3 text-right"><a href={f.site} target="_blank" rel="noreferrer" className="chip"><T en="Site" fr="Site" zh="官网" /> <ArrowUpRight /></a></td>
              </tr>
            ))}
          </Table>
        )}

        {l.companies && companies.length > 0 && (
          <Table title={<T en="Companies I like" fr="Les entreprises que j'aime" zh="我欣赏的公司" />} note={`${companies.length}`}>
            {companies.map((c) => (
              <tr key={c.name} className="border-b border-line align-baseline">
                <td className="py-3 pr-4 text-body">{c.name}</td>
                <td className="py-3 pr-4 text-small text-muted">{c.sector} · {c.stage} · {c.country}</td>
                <td className="hidden py-3 pr-4 text-small text-fg-2 md:table-cell">{c.why}</td>
                <td className="py-3 text-right"><a href={c.url} target="_blank" rel="noreferrer" className="chip"><T en="Site" fr="Site" zh="官网" /> <ArrowUpRight /></a></td>
              </tr>
            ))}
          </Table>
        )}
        </div>
      </div>
    </div>
  );
}

function Table({ title, note, children }: { title: React.ReactNode; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mt-10">
      <div className="label flex justify-between border-b border-line pb-2 text-muted">
        <span>{title}</span>
        {note && <span>{note}</span>}
      </div>
      <table className="w-full text-left">
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
