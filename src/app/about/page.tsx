import { books } from "@content/books";
import { about } from "@content/profile";
import type { Metadata } from "next";
import Image from "next/image";
import { CountUp } from "@/components/count-up";
import { SectionPage, Subhead } from "@/components/section-page";
import { T, t } from "@/components/t";
import { FRAMES } from "@/lib/frames";
import { num } from "@/lib/sections";

export const metadata: Metadata = { title: "About", description: "My path in four parts, one strength, one weakness, and the books I keep coming back to.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <SectionPage path="/about" intro={about.lead}>
      {/* The path in numbers */}
      <dl className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
        {about.figures.map((f) => (
          // dt must come first in the markup; the figure is shown on top
          <div key={f.label.en} className="flex flex-col-reverse gap-3 bg-bg p-6">
            <dt className="label text-muted">{t(f.label)}</dt>
            <dd className="display text-display-m">
              <CountUp value={f.value} />
            </dd>
          </div>
        ))}
      </dl>

      {/* The path in four parts, next to a frame from the moodboard */}
      <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <figure className="relative aspect-[4/5] overflow-hidden bg-ink lg:sticky lg:top-24 lg:self-start">
          <Image src={FRAMES[about.photo - 1]} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </figure>
        <ol>
          {about.parts.map((p, i) => (
            <li key={p.title.en} className="grid gap-3 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[9rem_1fr] md:gap-8">
              <h2 className="label pt-1.5 text-accent">
                {num(i)} · {t(p.title)}
              </h2>
              <p className="max-w-2xl text-body-l text-pretty text-fg-2">{t(p.text)}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* One strength, one weakness, in my own words */}
      <div className="mt-20 grid gap-px border border-line bg-line md:grid-cols-2">
        {about.traits.map((tr) => (
          <section key={tr.label.en} className="bg-bg p-6 sm:p-8">
            <p className="label text-accent">{t(tr.label)}</p>
            <h2 className="display mt-3 text-display-s">{t(tr.title)}</h2>
            <p className="mt-4 text-body-l text-pretty text-fg-2">{t(tr.text)}</p>
          </section>
        ))}
      </div>

      <dl className="mt-20 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {about.facts.map((f) => (
          <div key={f.label.en} className="border-t border-line pt-4">
            <dt className="label text-muted">{t(f.label)}</dt>
            <dd className="mt-1.5 text-body-l">{t(f.value)}</dd>
          </div>
        ))}
      </dl>

      <Subhead>
        <T en="Recently on my shelf" fr="Sur ma table de chevet" zh="最近在读" />
      </Subhead>
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {books.map((b) => (
          <li key={b.title.en} className="flex gap-5 bg-bg p-5">
            {/* a typographic cover in the book's colour */}
            <div aria-hidden className="relative flex aspect-[2/3] w-24 shrink-0 flex-col justify-between overflow-hidden p-2.5 text-white" style={{ backgroundColor: b.color }}>
              <span className="label opacity-70">{t(b.author)}</span>
              <span className="font-display text-body leading-tight font-medium tracking-tight">{t(b.title)}</span>
              <span className="absolute inset-y-0 left-1.5 w-px bg-white/20" />
            </div>
            <div className="min-w-0">
              <p className="label text-muted">{t(b.author)}</p>
              <h3 className="mt-2 display text-display-s">{t(b.title)}</h3>
              {b.note && <p className="mt-3 text-fg-2">{t(b.note)}</p>}
            </div>
          </li>
        ))}
      </ul>
    </SectionPage>
  );
}
