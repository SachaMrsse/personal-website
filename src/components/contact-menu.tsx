"use client";

import { profile } from "@content/profile";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { T } from "./t";

// Header call to action: "Contact" opens a small panel with every way to reach me.
// Closes on Escape, on a click outside, and after a choice.
export function ContactMenu() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const row = "flex items-center justify-between gap-6 px-4 py-2.5 text-body transition-colors hover:bg-fg/5";

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="contact-menu"
        className="btn btn-sm btn-primary"
      >
        Contact
        <ChevronDown className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        id="contact-menu"
        data-open={open || undefined}
        inert={!open}
        className="theme-dark absolute top-full right-0 z-50 mt-2 w-72 border border-line shadow-pop transition-[opacity,translate,clip-path] duration-300 ease-(--ease-out-soft) [clip-path:inset(0_0_100%_0)] -translate-y-1 opacity-0 data-open:translate-y-0 data-open:opacity-100 data-open:[clip-path:inset(0_0_0_0)]"
      >
        <p className="label px-4 pt-4 pb-2 text-muted"><T en="Write to me" fr="M'écrire" zh="给我写信" /></p>
        <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)} className={row}>
          <T en="Send an email" fr="Envoyer un email" zh="发送邮件" /> <ArrowUpRight className="size-4 text-muted" />
        </a>
        <button type="button" onClick={copy} className={`${row} w-full text-left`} aria-live="polite">
          <span className="truncate">{copied ? <T en="Copied" fr="Copié" zh="已复制" /> : profile.email}</span>
          {copied ? <Check className="size-4 text-lime" /> : <Copy className="size-4 text-muted" />}
        </button>

        <p className="label mt-1 border-t border-line px-4 pt-4 pb-2 text-muted"><T en="Elsewhere" fr="Ailleurs" zh="其他平台" /></p>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className={row}>
          LinkedIn <ArrowUpRight className="size-4 text-muted" />
        </a>
        <a href={profile.links.github} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className={profile.cv ? row : `${row} mb-2`}>
          GitHub <ArrowUpRight className="size-4 text-muted" />
        </a>
        {profile.cv && (
          <a href={profile.cv} download onClick={() => setOpen(false)} className={`${row} mb-2`}>
            <T en="Download CV" fr="Télécharger le CV" zh="下载简历" /> <ArrowDown className="size-4 text-muted" />
          </a>
        )}
      </div>
    </div>
  );
}
