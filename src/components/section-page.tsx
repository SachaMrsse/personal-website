import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { num, sections } from "@/lib/sections";
import { Footer } from "./footer";
import { T, type L } from "./t";
import { TopBar } from "./top-bar";

// Shared shell for every inner page, in the same ruled frame as the home page:
// breadcrumb, title, intro, the content, then previous / next and the footer.
export function SectionPage({ path, intro, children }: { path: string; intro: L; children: ReactNode }) {
  const i = sections.findIndex((s) => s.href === path);
  if (i < 0) notFound(); // the page was not added to lib/sections.ts
  const page = sections[i];
  const prev = sections[(i - 1 + sections.length) % sections.length];
  const next = sections[(i + 1) % sections.length];
  return (
    <>
      <TopBar />
      <main>
        <div className="frame gutter label flex items-center justify-between border-b border-line py-3 text-muted">
          <nav aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-fg"><T en="Home" fr="Accueil" /></Link>
            <span className="mx-2">/</span>
            <span className="text-fg" aria-current="page"><T en={page.label} fr={page.labelFr} /></span>
          </nav>
          <span>{num(i)} / {num(sections.length - 1)}</span>
        </div>

        <header className="frame gutter border-b border-line pt-16 pb-14 lg:pt-24">
          <p className="label text-accent">[{num(i)}]</p>
          <h1 className="mt-6 display text-display-l"><T en={page.label} fr={page.labelFr} /></h1>
          <p className="mt-6 max-w-2xl text-lead tracking-tight text-pretty text-fg-2"><T en={intro.en} fr={intro.fr} /></p>
        </header>

        <div className="frame gutter py-16 lg:py-20">{children}</div>

        <nav aria-label="Other sections" className="frame grid border-t border-line sm:grid-cols-2">
          <Link href={prev.href} className="gutter group flex flex-col gap-3 border-b border-line py-8 sm:border-r sm:border-b-0">
            <span className="label flex items-center gap-2 text-muted">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> <T en="Previous" fr="Précédent" />
            </span>
            <span className="display text-display-s transition-colors group-hover:text-accent"><T en={prev.label} fr={prev.labelFr} /></span>
          </Link>
          <Link href={next.href} className="gutter group flex flex-col items-end gap-3 py-8 text-right">
            <span className="label flex items-center gap-2 text-muted">
              <T en="Next" fr="Suivant" /> <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="display text-display-s transition-colors group-hover:text-accent"><T en={next.label} fr={next.labelFr} /></span>
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}

// A small heading inside a page, e.g. "Roles, most recent first".
export function Subhead({ children, first }: { children: ReactNode; first?: boolean }) {
  return <h2 className={`label mb-2 text-muted ${first ? "" : "mt-24"}`}>{children}</h2>;
}
