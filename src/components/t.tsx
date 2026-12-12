import type { ReactNode } from "react";

export type L = { en: string; fr: string };

// Both languages are rendered; CSS shows the one set on <html lang>. No flash, works in server components.
export function T({ en, fr }: { en: ReactNode; fr: ReactNode }) {
  return (
    <>
      <span lang="en" className="i18n-en">{en}</span>
      <span lang="fr" className="i18n-fr">{fr}</span>
    </>
  );
}

export const t = (l: L) => <T en={l.en} fr={l.fr} />;
