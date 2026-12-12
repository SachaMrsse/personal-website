import { books } from "@content/books";
import { about } from "@content/profile";
import type { Metadata } from "next";
import { SectionPage, Subhead } from "@/components/section-page";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <SectionPage path="/about" intro={{ en: about.lead, fr: "Mon parcours n'a rien d'une ligne droite, et ça me va très bien." }}>
      <div className="max-w-3xl space-y-5 text-body-l text-fg-2">
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <dl className="mt-16 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {about.facts.map((f) => (
          <div key={f.label} className="border-t border-line pt-4">
            <dt className="label text-muted">{f.label}</dt>
            <dd className="mt-1.5 text-body-l">{f.value}</dd>
          </div>
        ))}
      </dl>
      <Subhead>Recently on my shelf</Subhead>
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {books.map((b) => (
          <li key={b.title} className="flex gap-5 bg-bg p-5">
            {/* a typographic cover in the book's colour */}
            <div aria-hidden className="relative flex aspect-[2/3] w-24 shrink-0 flex-col justify-between overflow-hidden p-2.5 text-white" style={{ backgroundColor: b.color }}>
              <span className="label opacity-70">{b.author}</span>
              <span className="font-display text-body leading-tight font-medium tracking-tight">{b.title}</span>
              <span className="absolute inset-y-0 left-1.5 w-px bg-white/20" />
            </div>
            <div className="min-w-0">
              <p className="label text-muted">{b.author}</p>
              <h3 className="mt-2 display text-display-s">{b.title}</h3>
              {b.note && <p className="mt-3 text-fg-2">{b.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </SectionPage>
  );
}
