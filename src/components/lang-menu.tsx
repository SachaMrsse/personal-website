"use client";

import { Check, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type Lang, LANGS, T } from "./t";

// Sets the page language and remembers it for the next visit (read back by the boot script in layout.tsx).
function applyLang(code: Lang) {
  document.documentElement.lang = code;
  try {
    localStorage.setItem("lang", code);
  } catch {}
}

// Globe button: opens a small list of languages. The choice sets <html lang> and is remembered.
// Closes on Escape, on a click outside, and after a choice.
export function LangMenu() {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Lang>("en");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const toggle = () => {
    setCurrent(document.documentElement.lang as Lang);
    setOpen((o) => !o);
  };
  const choose = (code: Lang) => {
    applyLang(code);
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label="Language"
        className="label flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
      >
        <Globe className="size-3.5" strokeWidth={1.5} />
        <T en="EN" fr="FR" zh="中文" />
      </button>

      <ul
        id="lang-menu"
        data-open={open || undefined}
        inert={!open}
        className="theme-dark absolute top-full right-0 z-50 mt-3 w-44 border border-line py-1.5 shadow-pop transition-[opacity,translate,clip-path] duration-300 ease-(--ease-out-soft) [clip-path:inset(0_0_100%_0)] -translate-y-1 opacity-0 data-open:translate-y-0 data-open:opacity-100 data-open:[clip-path:inset(0_0_0_0)]"
      >
        {LANGS.map((l) => (
          <li key={l.code}>
            <button
              type="button"
              lang={l.code}
              aria-current={current === l.code || undefined}
              onClick={() => choose(l.code)}
              className="flex w-full items-center justify-between gap-4 bg-bg px-4 py-2.5 text-left text-body text-fg-2 transition-colors hover:bg-fg/5 hover:text-fg aria-[current]:text-fg"
            >
              <span>{l.name}</span>
              <span className="label text-muted">{current === l.code ? <Check className="size-3.5 text-lime" /> : l.short}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
