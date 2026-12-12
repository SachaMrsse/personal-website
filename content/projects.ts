// Selected work, newest first. TODO marks what is still to be written.

export type Cover = "match" | "claw" | "pipeline" | "bars" | "globe";

export type Project = {
  slug: string;
  title: string;
  kicker: string; // short category line
  year: string;
  start: string; // YYYY-MM, only to keep the list in order
  role: string;
  summary: string;
  cover: Cover;
  context: string;
  objectives: string[];
  contribution: string[];
  results?: string[];
  stack: string[];
  links?: { label: string; href: string }[];
  words: [string, string]; // two words set on the generated cover, like the LinkedIn banner
  image?: string; // a real photo in public/projects; without one, a generated cover is shown
  draft?: boolean; // case study still being written
};

const all: Project[] = [
  {
    slug: "antoo",
    title: "Antoo",
    kicker: "Startup · Co-founder matching",
    year: "2024 - 2026",
    start: "2024-05",
    role: "Co-founder & CEO",
    summary: "A platform that helps entrepreneurs in France find the right co-founder. From zero to 100+ users.",
    cover: "match",
    words: ["MATCH", "FOUNDERS"],
    context:
      "Finding the right co-founder is one of the hardest early steps for an entrepreneur. Antoo set out to make that match easier for founders in France.",
    objectives: [
      "Validate the need with real entrepreneurs.",
      "Launch an MVP quickly and grow a first community.",
      "Build partnerships with the entrepreneurship ecosystem.",
    ],
    contribution: [
      "Led a three-person team (CTO, CMO) in product sprints.",
      "Ran user research, wrote functional specifications and shipped a no-code MVP.",
      "Set up the first product metrics: sign-ups, onboarding conversion and activation.",
      "Pitched at Université Paris-Dauphine and Paris-Assas.",
    ],
    results: [
      "100+ users and 20+ partnerships with associations and institutions.",
      "Incubated at NEOMA StartupLab, French National Student-Entrepreneur Status (Pépite) awarded twice.",
      "Featured in a TalTech news article on student founders.",
    ],
    stack: ["Product management", "User research", "No-code", "Product metrics"],
    links: [
      {
        label: "TalTech article",
        href: "https://taltech.ee/en/news/startup-founders-and-future-builders-how-taltech-sbg-empowers-entrepreneurial-students",
      },
      { label: "Pitch at Dauphine", href: "https://www.linkedin.com/feed/update/urn:li:activity:7273290593445806080/" },
      { label: "NEOMA StartupLab", href: "https://startuplab.neoma-bs.fr/fr/" },
      {
        label: "Student-Entrepreneur Status",
        href: "https://www.enseignementsup-recherche.gouv.fr/fr/statut-national-etudiant-entrepreneur-46412",
      },
    ],
  },
  {
    slug: "openclaw",
    title: "OpenClaw hackathon",
    kicker: "Hackathon · Shenzhen",
    year: "2026",
    start: "2026-12",
    role: "Participant",
    summary: "A hackathon in Shenzhen, the city that builds the world's hardware.",
    cover: "claw",
    words: ["BUILD", "SHENZHEN"],
    // TODO(Sacha): the problem you tackled, your team, what you built, the result.
    context: "Took part in the Shenzhen hackathon during my semester in China.",
    objectives: ["Details coming soon."],
    contribution: ["Details coming soon."],
    stack: ["AI agents"],
    links: [{ label: "ClawCon event", href: "https://luma.com/9dvpb26c" }],
    draft: true,
  },
  {
    slug: "funding-pipeline",
    title: "Funding pipeline",
    kicker: "Automation · AI SaaS",
    year: "2026",
    start: "2026-01",
    role: "Product & Customer Success Manager at Ouisub",
    summary: "Helping automate the collection of 1,000+ funding opportunities for French non-profits.",
    cover: "pipeline",
    words: ["AUTOMATE", "FUNDING*"],
    context:
      "Ouisub is an AI SaaS platform that helps French non-profits find funding. Its value depends on a large, clean and up-to-date base of funding opportunities.",
    objectives: [
      "Collect and structure funding opportunities faster.",
      "Improve data quality and turnaround time.",
      "Keep 50 client accounts happy and feed the product with their needs.",
    ],
    contribution: [
      "Helped automate the collection and structuring of 1,000+ funding opportunities with Excel and n8n.",
      "Looked after a portfolio of 50 client accounts: onboarding, follow-up and retention.",
      "Turned user feedback into feature requests for the product team.",
    ],
    stack: ["n8n", "Excel", "Customer success", "Product feedback"],
    links: [{ label: "Ouisub", href: "https://ouisub.fr" }],
  },
  {
    slug: "kpi-dashboards",
    title: "First KPI dashboards",
    kicker: "Data · Operations",
    year: "2023",
    start: "2023-06",
    role: "Operations Analyst at B'Altech",
    summary: "Rebuilding 20+ years of accounting records into a company's first KPI dashboards.",
    cover: "bars",
    words: ["ANALYZE", "KPI*"],
    context:
      "A small company with two decades of accounting records and no clear view of its numbers. Management needed visibility to make decisions.",
    objectives: ["Bring the historical records into one structured system.", "Give management its first KPIs."],
    contribution: [
      "Rebuilt 20+ years of accounting records into a structured Excel system, with the external accountant.",
      "Analysed 1,000+ sales records to identify commercial improvements.",
      "Built the company's first KPI dashboards for management.",
    ],
    stack: ["Excel", "KPI reporting", "Sales analysis"],
    links: [{ label: "B'Altech", href: "https://baltech-france.com" }],
  },
  {
    slug: "this-website",
    title: "This website",
    kicker: "Design · Code",
    year: "2026",
    start: "2026-12",
    role: "Design, content & build",
    summary: "My personal index, designed and built while learning to code.",
    cover: "globe",
    words: ["DESIGN", "CODE*"],
    context:
      "I wanted a personal site with real character instead of a template: a place for my work, my path and what I'm curious about.",
    objectives: ["A clean, data-inspired design with its own identity.", "Clean, maintainable code I understand."],
    contribution: [
      "Art direction, writing and structure.",
      "Built with Next.js, TypeScript and Tailwind CSS, with an AI pair programmer.",
      "An intro and animations with GSAP and Motion.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Motion"],
    links: [{ label: "Source code", href: "https://github.com/SachaMrsse/Portofolio" }],
  },
];

export const projects = [...all].sort((a, b) => b.start.localeCompare(a.start));
