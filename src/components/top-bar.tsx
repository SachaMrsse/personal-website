"use client";

import { profile } from "@content/profile";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock } from "./clock";
import { ContactMenu } from "./contact-menu";
import { LangToggle } from "./lang-toggle";
import { Logo } from "./logo";
import { num, sections } from "@/lib/sections";
import { T } from "./t";

// Sticky ruled header. Desktop: mark on the left; sections, language and the contact menu on the right.
// Mobile: mark, language, and a menu that opens the same sections full screen.
export function TopBar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  // Lock the page behind the mobile menu; Escape closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="frame gutter flex h-14 items-center justify-between gap-6">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 text-body font-medium tracking-tight"
          >
            <Logo className="h-4" />
            Sacha Mairesse
          </Link>

          <div className="flex items-center gap-8">
            <nav aria-label="Sections" className="hidden h-14 items-stretch gap-7 lg:flex">
              {sections.map((s) => {
                const current = path.startsWith(s.href);
                return (
                  <Link
                    key={s.href}
                    href={s.href}
                    aria-current={current ? "page" : undefined}
                    className={`group relative flex items-center text-small transition-colors hover:text-fg ${current ? "text-fg" : "text-muted"}`}
                  >
                    <T en={s.label} fr={s.labelFr} />
                    <span
                      className={`absolute inset-x-0 -bottom-px h-px origin-left bg-fg transition-transform duration-500 ease-(--ease-out-soft) ${current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-4">
              <LangToggle />
              <div className="hidden sm:block">
                <ContactMenu />
              </div>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="btn btn-sm btn-ghost lg:hidden"
              >
                {open ? <T en="Close" fr="Fermer" /> : "Menu"}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Outside the header: its backdrop blur would trap a fixed panel inside its 56px. */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Sections"
          className="frame fixed inset-x-0 top-14 bottom-0 z-60 flex flex-col overflow-y-auto bg-bg lg:hidden"
        >
          <ol>
            {sections.map((s, i) => (
              <li key={s.href} className="border-b border-line">
                <Link
                  href={s.href}
                  onClick={() => setOpen(false)}
                  aria-current={path.startsWith(s.href) ? "page" : undefined}
                  className="gutter group flex items-baseline gap-4 py-5"
                >
                  <span className="label text-accent">{num(i)}</span>
                  <span className="display text-display-s">
                    <T en={s.label} fr={s.labelFr} />
                  </span>
                  <ArrowRight className="ml-auto size-5 self-center text-muted transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ol>
          <div className="gutter mt-auto flex items-center justify-between gap-4 border-t border-line py-5">
            <span className="label text-muted">
              <T en="Shanghai" fr="Shanghai" /> · <Clock />
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="btn btn-sm btn-primary"
            >
              Contact <ArrowUpRight />
            </a>
          </div>
        </nav>
      )}
    </>
  );
}
