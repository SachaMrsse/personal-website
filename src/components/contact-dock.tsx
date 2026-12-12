"use client";

import { profile } from "@content/profile";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Floating contact: my email, one click to copy, one click to write.
// On the home page it waits until the hero (which has its own buttons) is scrolled past.
export function ContactDock() {
  const [copied, setCopied] = useState(false);
  const home = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const shown = !home || scrolled;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div
      inert={!shown}
      className={`fixed right-4 bottom-4 z-50 flex transition-[opacity,translate] duration-500 ease-(--ease-out-soft) ${shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
    <div className="theme-dark flex items-center gap-1 border border-fg/10 bg-bg/90 p-1 pl-4 text-small text-fg shadow-pop backdrop-blur-md">
      <span className="hidden sm:inline">{profile.email}</span>
      <span className="sm:hidden">Email</span>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : "Copy email"}
        className="ml-2 grid size-8 place-items-center transition-colors hover:bg-fg/10"
      >
        {copied ? <Check className="size-3.5 text-lime" /> : <Copy className="size-3.5" />}
      </button>
      <a
        href={`mailto:${profile.email}`}
        aria-label="Write an email"
        className="grid size-8 place-items-center bg-fg text-bg transition-colors hover:bg-white"
      >
        <ArrowUpRight className="size-4" />
      </a>
      <span role="status" className="sr-only">{copied ? "Email copied to clipboard" : ""}</span>
    </div>
    </div>
  );
}
