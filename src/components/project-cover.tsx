import type { ReactNode } from "react";
import Image from "next/image";
import { FRAMES } from "@/lib/frames";

// Composition of the LinkedIn banner, as % of the cover: [top, left, width, fill].
// "img" bars are windows onto one of the 23 blurred frames.
type Fill = "blue" | "cobalt" | "navy" | "sky" | "lime" | "lime-2" | "forest" | "img";
const BARS: [number, number, number, Fill][] = [
  [12, 4, 80, "blue"],
  [19, 52, 48, "cobalt"],
  [26, 52, 48, "navy"],
  [34, 10, 46, "cobalt"],
  [41, 10, 46, "navy"],
  [49, 6, 42, "blue"],
  [56, 0, 50, "cobalt"],
  [65, 36, 40, "sky"],
  [72, 29, 36, "img"],
  [79, 23, 40, "img"],
  [86, 23, 40, "blue"],
];
const SIGNAL: [number, number, Fill][] = [
  [65, 18, "lime"],
  [72, 10, "lime-2"],
  [79, 16, "forest"],
];
const BG: Record<Exclude<Fill, "img">, string> = {
  blue: "bg-blue",
  cobalt: "bg-cobalt",
  navy: "bg-navy",
  sky: "bg-sky",
  lime: "bg-lime",
  "lime-2": "bg-lime-2",
  forest: "bg-forest",
};
const H = 7; // bar height, %

function hash(s: string) {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

// A project's picture: its real photo when there is one, otherwise a cover in the banner's language,
// with the project's two words. Mirrored and shifted per project so no two look the same.
export function ProjectCover({ slug, image, words, label }: { slug: string; image?: string; words: [string, string]; label: ReactNode }) {
  if (image) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image src={image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
      </div>
    );
  }
  const h = hash(slug);
  const flip = h % 2 === 1;
  const shift = (h % 5) * 2 - 4; // -4 to +4 %
  const frames = [FRAMES[h % FRAMES.length], FRAMES[(h >>> 3) % FRAMES.length]];
  // Bars stay inside the cover; the first one carries a word, so it keeps a 4% margin.
  const x = (left: number, w: number, min = 0) => Math.max(min, Math.min(100 - w, (flip ? 100 - left - w : left) + shift));
  let img = 0;

  return (
    <div aria-hidden className="relative aspect-[4/3] overflow-hidden bg-ink [container-type:inline-size]">
      {BARS.map(([top, left, w, fill], i) => {
        const style = { top: `${top}%`, left: `${x(left, w, i === 0 ? 4 : 0)}%`, width: `${w}%`, height: `${H}%` };
        if (fill === "img") {
          const src = frames[img++];
          return (
            <span key={i} className="absolute overflow-hidden" style={style}>
              <Image src={src} alt="" fill sizes="30vw" className="scale-150 object-cover" />
            </span>
          );
        }
        return <span key={i} className={`absolute ${BG[fill]}`} style={style} />;
      })}
      {SIGNAL.map(([top, w, fill], i) => (
        <span key={`s${i}`} className={`absolute ${BG[fill as Exclude<Fill, "img">]}`} style={{ top: `${top}%`, width: `${w}%`, height: `${H}%`, [flip ? "left" : "right"]: 0 }} />
      ))}

      {/* Each word sits on its own colour bar: trimmed to cap height and baseline, so the letters touch the bar
          and share its edge, like the banner's FINANCE and DATA*. */}
      <Word text={words[0]} colour="text-blue" size="text-[6cqw]" bottom={100 - BARS[0][0]} edge={x(BARS[0][1], BARS[0][2], 4)} align="left" />
      <Word text={words[1]} colour="text-lime" size="text-[5cqw]" bottom={100 - SIGNAL[0][0]} edge={0} align={flip ? "left" : "right"} />
      <span className={`label absolute bottom-[3%] text-white/60 ${flip ? "right-[4%]" : "left-[4%]"}`}>{label}</span>
    </div>
  );
}

// A word whose ink box is exactly its letters (no line-gap), so it can sit flush on a bar.
function Word({ text, colour, size, bottom, edge, align }: { text: string; colour: string; size: string; bottom: number; edge: number; align: "left" | "right" }) {
  return (
    <span
      className={`absolute z-10 font-display leading-none font-medium tracking-tight whitespace-nowrap [text-box:trim-both_cap_alphabetic] ${size} ${colour}`}
      style={{ bottom: `${bottom}%`, [align]: `${edge}%` }}
    >
      {text}
    </span>
  );
}
