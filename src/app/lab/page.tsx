import { notFound } from "next/navigation";
import { Logo, type Mark } from "@/components/logo";

// Dev-only page to compare logo drafts side by side, light and dark, from favicon size to large.
const MARKS: { id: Mark; name: string; idea: string }[] = [
  { id: "banner", name: "0 · Banner", idea: "The LinkedIn banner reduced to a square: offset brand-blue bars and the lime bar of DATA*. Your identity, already known on LinkedIn." },
  { id: "motion", name: "A · Motion", idea: "A blue block moving fast, with its motion-blur trail: the blurred photos of life, drawn as data. Nothing about a letter." },
  { id: "knight", name: "B · Knight", idea: "A knight's move on a 3 x 3 board, from the ink square to the blue one: the chess club, strategy, the unexpected path." },
  { id: "horizon", name: "C · Horizon", idea: "A square sun over a blue horizon: nature, landscapes, travel." },
  { id: "window", name: "D · Window", idea: "The intro's window opening onto one blue field: noise to signal." },
  { id: "rise", name: "E · Rise", idea: "Previous draft, for reference." },
];

export default function Lab() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="frame gutter py-16">
      <h1 className="display text-display-m">Logo drafts</h1>
      <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
        {MARKS.map((m) => (
          <section key={m.id} className="grid grid-cols-2 bg-bg">
            <div className="flex flex-col gap-6 p-6">
              <p className="label text-accent">{m.name}</p>
              <div className="flex items-end gap-5">
                <Logo mark={m.id} className="h-20" />
                <Logo mark={m.id} className="h-8" />
                <Logo mark={m.id} className="h-4" />
              </div>
              <p className="flex items-center gap-2.5 text-body font-medium tracking-tight"><Logo mark={m.id} className="h-4" /> Sacha Mairesse</p>
              <p className="text-small text-muted">{m.idea}</p>
            </div>
            <div className="theme-dark flex flex-col justify-center gap-6 p-6">
              <Logo mark={m.id} className="h-20" />
              <p className="flex items-center gap-2.5 text-body font-medium tracking-tight"><Logo mark={m.id} className="h-4" /> Sacha Mairesse</p>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
