"use client";

import { Globe } from "lucide-react";

// Globe button: switches <html lang> between English and French and remembers the choice.
export function LangToggle() {
  const toggle = () => {
    const next = document.documentElement.lang === "fr" ? "en" : "fr";
    document.documentElement.lang = next;
    try {
      localStorage.setItem("lang", next);
    } catch {}
  };
  return (
    <button type="button" onClick={toggle} aria-label="Language: English / Français" className="label flex items-center gap-1.5 text-muted transition-colors hover:text-fg">
      <Globe className="size-3.5" strokeWidth={1.5} />
      <span className="lang-en">EN</span>
      <span className="text-fg/25">/</span>
      <span className="lang-fr">FR</span>
    </button>
  );
}
