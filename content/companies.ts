// Companies and startups I like, as a small database. Shown inside "What I like" > Finance, VC & startups.
// TODO(Sacha): add the companies you like. One line each; `why` is your own words.

export type Company = {
  name: string;
  sector: string; // e.g. "Fintech", "AI", "Climate"
  stage: string; // e.g. "Seed", "Series B", "Public"
  country: string;
  why: string;
  url: string;
};

export const companies: Company[] = [];
