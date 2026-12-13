import type { ReactNode } from "react";

// The site's languages. The code is what <html lang> is set to.
export const LANGS = [
  { code: "en", short: "EN", name: "English" },
  { code: "fr", short: "FR", name: "Français" },
  { code: "zh-Hans", short: "中文", name: "简体中文" },
] as const;
export type Lang = (typeof LANGS)[number]["code"];

export type L = { en: string; fr: string; zh: string };

// Every language is rendered; CSS shows the one set on <html lang>. No flash, works in server components.
export function T({ en, fr, zh }: { en: ReactNode; fr: ReactNode; zh: ReactNode }) {
  return (
    <>
      <span lang="en" className="i18n-en">{en}</span>
      <span lang="fr" className="i18n-fr">{fr}</span>
      <span lang="zh-Hans" className="i18n-zh">{zh}</span>
    </>
  );
}

export const t = (l: L) => <T en={l.en} fr={l.fr} zh={l.zh} />;
