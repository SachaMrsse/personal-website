import { profile } from "@content/profile";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { FRAMES } from "@/lib/frames";
import { Logo } from "./logo";
import { T } from "./t";

const STRIP = [0, 9, 20, 12, 16, 3]; // frame indexes

// Dark footer: the frames come back as a strip, then one clear call to action.
export function Footer() {
  return (
    <footer className="theme-dark">
      <div aria-hidden className="grid grid-cols-3 sm:grid-cols-6">
        {STRIP.map((n, i) => (
          <div key={n} className={`relative h-28 sm:h-36 ${i > 2 ? "max-sm:hidden" : ""}`}>
            <Image src={FRAMES[n]} alt="" fill sizes="(min-width: 640px) 17vw, 33vw" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="frame gutter grid gap-10 py-16 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="label text-muted"><span className="text-accent">[D]</span> Contact</p>
          <a href={`mailto:${profile.email}`} className="display mt-4 block text-display-l transition-colors hover:text-lime">
            <T en="Let's talk." fr="Parlons-en." zh="聊聊吧。" />
          </a>
          <p className="mt-4 text-fg-2">{profile.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="chip">LinkedIn <ArrowUpRight /></a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="chip">GitHub <ArrowUpRight /></a>
          {profile.cv && <a href={profile.cv} download className="chip">CV <ArrowDown /></a>}
        </div>
      </div>
      <div className="frame gutter label flex items-center justify-between border-t border-line py-4 text-muted">
        <span className="flex items-center gap-2.5"><Logo className="h-3" /> © 2026 Sacha Mairesse</span>
        <span>1 · 1 · 2 · 3 · 5</span>
      </div>
    </footer>
  );
}
