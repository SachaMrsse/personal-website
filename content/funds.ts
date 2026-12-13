// What I follow (the funds): independent personal research. Not affiliated with any firm, not an investor.
// Rule: "official" fields come only from the firm's own published pages, with the source URL
// and the date it was read. My commentary goes in "notes" and is always shown as mine.

export type Source = { label: string; href: string; read: string };

export type Fund = {
  slug: string;
  name: string;
  site: string;
  status: "in-progress" | "published";
  official?: {
    thesis?: string;
    stages?: string[];
    geography?: string[];
    themes?: string[];
    portfolio?: string[];
  };
  notes?: string[];
  sources: Source[];
};

// Starting list, not a ranking. Profiles are filled in one by one from original sources.
export const funds: Fund[] = [
  { slug: "kima", name: "Kima Ventures", site: "https://www.kimaventures.com", status: "in-progress", sources: [] },
  { slug: "founders-future", name: "Founders Future", site: "https://www.foundersfuture.com", status: "in-progress", sources: [] },
  { slug: "accel", name: "Accel", site: "https://www.accel.com", status: "in-progress", sources: [] },
  { slug: "sequoia", name: "Sequoia Capital", site: "https://www.sequoiacap.com", status: "in-progress", sources: [] },
  { slug: "blackbird", name: "Blackbird Ventures", site: "https://www.blackbird.vc", status: "in-progress", sources: [] },
  { slug: "partech", name: "Partech", site: "https://partechpartners.com", status: "in-progress", sources: [] },
  { slug: "gv", name: "GV (Google Ventures)", site: "https://www.gv.com", status: "in-progress", sources: [] },
];
