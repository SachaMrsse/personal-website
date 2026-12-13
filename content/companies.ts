// Companies and startups I like, as a small database. Shown inside "What I like" > Finance, VC & startups.
// Empty for now: the table only shows once a company is listed.

export type Company = {
  name: string;
  sector: string; // e.g. "Fintech", "AI", "Climate"
  stage: string; // e.g. "Seed", "Series B", "Public"
  country: string;
  why: string;
  url: string;
};

export const companies: Company[] = [];
