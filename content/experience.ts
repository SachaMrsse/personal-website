// Timeline, written newest first. Source: CV (EN, 2027) and LinkedIn.
// The site shows it newest first, without hidden items: use `entries` below, never `timeline` directly.

export type Kind = "work" | "education" | "milestone";

export type TimelineItem = {
  year: string; // used to group items
  period: string;
  kind: Kind;
  title: string;
  org: string;
  place: string;
  summary?: string; // one line: what the place is
  points?: string[];
  tags?: string[];
  caseStudy?: string; // slug in content/projects.ts
  links?: { label: string; href: string }[];
  url?: string; // official site of the organisation or programme
  logo?: string; // grainy tile in public/logos (a "-color" twin shows on hover)
  next?: boolean;
  featured?: boolean; // an event shown with the roles on the Experience page
  hidden?: boolean; // kept for later, not shown on the site
};

// Official page of the French National Student-Entrepreneur Status (awarded twice, for Antoo).
export const PEPITE = "https://www.enseignementsup-recherche.gouv.fr/fr/statut-national-etudiant-entrepreneur-46412";

export const timeline: TimelineItem[] = [
  {
    year: "2026",
    period: "Dec 2026",
    kind: "milestone",
    title: "Hackathon",
    org: "OpenClaw",
    logo: "/marks/openclaw.png",
    url: "https://luma.com/9dvpb26c",
    featured: true,
    caseStudy: "openclaw",
    place: "Shenzhen, China",
  },
  {
    year: "2027",
    period: "From Jan 2027",
    kind: "milestone",
    title: "Moving to Auckland",
    hidden: true, // Sacha: the next step is not decided yet
    org: "Next stop",
    place: "Auckland, New Zealand",
    points: ["Looking for an end-of-studies internship in a large company with real impact."],
    next: true,
  },
  {
    year: "2026",
    period: "Sep 2026 - Jan 2027",
    kind: "education",
    title: "Dual Master's, Innovation & Entrepreneurship",
    org: "Shanghai University (UTSEUS)",
    logo: "/marks/shanghai.png",
    url: "https://utseus.shu.edu.cn/en/Education_en/IE2_for_master.htm",
    place: "Shanghai, China",
    points: ["Company visits to IKEA China and ZucZug. La French Tech Shanghai, Founders Pitch, Green Next."],
  },
  {
    year: "2026",
    period: "Jan - Jul 2026",
    kind: "work",
    title: "Product & Customer Success Manager Intern",
    org: "Ouisub",
    url: "https://ouisub.fr",
    logo: "/marks/ouisub.png",
    place: "Marseille, France",
    summary: "An AI SaaS that helps French non-profits find funding.",
    points: [
      "Ran a portfolio of 50 client accounts end to end: onboarding, follow-up and retention.",
      "Helped automate the collection and structuring of 1,000+ funding opportunities (Excel, n8n).",
      "Turned what clients told me into feature requests for the product team.",
    ],
    tags: ["Customer success", "Product feedback", "n8n", "Excel"],
    caseStudy: "funding-pipeline",
  },
  {
    year: "2025",
    period: "Sep 2025 - Jan 2026",
    kind: "work",
    title: "Digital & Tech Ambassador",
    org: "NEOMA Business School",
    hidden: true, // Sacha: to show somewhere else later
    url: "https://neoma-bs.com",
    place: "Reims, France",
  },
  {
    year: "2025",
    period: "Feb - Jun 2025",
    kind: "education",
    title: "Erasmus Exchange, Business & Management",
    org: "TalTech",
    logo: "/marks/taltech.png",
    url: "https://taltech.ee/en",
    place: "Tallinn, Estonia",
    points: ["Financial modelling, money & financial institutions, entrepreneurship & business planning."],
  },
  {
    year: "2024",
    period: "May 2024 - May 2026",
    kind: "work",
    title: "Co-Founder & CEO",
    org: "Antoo",
    logo: "/marks/antoo.png",
    place: "Paris, France",
    summary: "The platform I co-founded to help entrepreneurs in France find the right co-founder.",
    points: [
      "Took it from zero to 100+ users and 20+ partnerships with associations and institutions.",
      "Led a three-person team (CTO, CMO) in product sprints.",
      "Ran user research, wrote the specifications, shipped a no-code MVP and set up the first product metrics.",
      "Pitched at Université Paris-Dauphine and Paris-Assas. Incubated at NEOMA.",
    ],
    tags: ["Entrepreneurship", "Product management", "User research", "No-code"],
    caseStudy: "antoo",
    links: [
      {
        label: "TalTech article",
        href: "https://taltech.ee/en/news/startup-founders-and-future-builders-how-taltech-sbg-empowers-entrepreneurial-students",
      },
      { label: "NEOMA StartupLab", href: "https://startuplab.neoma-bs.fr/fr/" },
      { label: "Student-Entrepreneur Status", href: PEPITE },
    ],
  },
  {
    year: "2024",
    period: "Sep 2024",
    hidden: true, // Sacha: to show somewhere else later
    kind: "milestone",
    title: "National Student-Entrepreneur Status",
    org: "Pépite France",
    place: "France",
    points: ["Awarded twice, for Antoo."],
  },
  {
    year: "2024",
    period: "Jul - Dec 2024",
    kind: "work",
    title: "Business Developer & Account Manager Intern",
    org: "Ubiq",
    logo: "/marks/ubiq.png",
    url: "https://www.ubiq.fr",
    place: "Paris, France",
    points: [
      "Took a B2B deal from a first LinkedIn message to a signed €7,200 contract.",
      "Managed the pipeline and the client follow-up in Pipedrive.",
    ],
    tags: ["Business development", "Account management", "Pipedrive"],
  },
  {
    year: "2024",
    period: "Oct 2024",
    kind: "milestone",
    title: "Guest speaker",
    org: "Genius Dauphine",
    logo: "/marks/genius.png",
    url: "https://www.geniusfederation.org/en",
    place: "Paris, France",
    points: ["Workshops on entrepreneurship and MVP development for student founders."],
    links: [{ label: "LinkedIn post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7273290593445806080/" }],
  },
  {
    year: "2024",
    period: "Apr - May 2024",
    kind: "milestone",
    title: "Volunteer",
    org: "VivaTech",
    logo: "/marks/vivatech.png",
    url: "https://vivatech.com",
    place: "Paris, France",
  },
  {
    year: "2023",
    period: "Sep 2023 - Jan 2024",
    kind: "education",
    title: "Web Development Certificate",
    org: "Epitech",
    logo: "/marks/epitech.png",
    url: "https://www.epitech.eu",
    place: "Paris, France",
    points: ["HTML & CSS, SQL, PHP and JavaScript."],
  },
  {
    year: "2023",
    period: "Jun - Aug 2023",
    kind: "work",
    title: "Operations Analyst Intern",
    org: "B'Altech",
    url: "https://baltech-france.com",
    logo: "/marks/baltech.png",
    place: "Paris area, France",
    points: [
      "Rebuilt 20+ years of accounting records into a structured Excel system, with the external accountant.",
      "Analysed 1,000+ sales records to find commercial improvements.",
      "Built the company's first KPI dashboards for management.",
    ],
    tags: ["Excel", "KPI reporting", "Sales analysis"],
    caseStudy: "kpi-dashboards",
  },
  {
    year: "2022",
    period: "Sep 2022 - Aug 2027",
    kind: "education",
    title: "Master of Technology Management (TEMA)",
    org: "NEOMA Business School",
    logo: "/marks/neoma.png",
    url: "https://neoma-bs.com/programmes/tema",
    place: "Reims, France",
    points: ["Digital Transformation track, SQL and Python electives. GPA 3.6/4.0."],
  },
];

// Real figures from the roles above, shown as counters on the Experience page.
export const highlights = [
  { value: 100, suffix: "+", label: "users on Antoo, from zero", org: "Antoo" },
  { value: 50, suffix: "", label: "client accounts looked after", org: "Ouisub" },
  { value: 1000, suffix: "+", label: "funding opportunities automated", org: "Ouisub" },
  { value: 7200, prefix: "€", suffix: "", label: "B2B contract, first message to signature", org: "Ubiq" },
];

// Reads a period ("Sep 2025 - Jan 2026", "Jan - Jul 2026", "Dec 2026", "From Jan 2027")
// into [start, end) in months since 2022, so lists and the chart sort on real dates.
export const FROM = 2022;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function span(period: string): [number, number] {
  const parts = period.replace(/^From\s+/, "").split(/\s+-\s+/);
  const read = (s: string, fallbackYear?: number) => {
    const m = s.match(/([A-Z][a-z]{2})?\s*(\d{4})?/);
    return { year: m?.[2] ? Number(m[2]) : (fallbackYear ?? FROM), month: m?.[1] ? MONTHS.indexOf(m[1]) : null };
  };
  const end = read(parts[parts.length - 1]);
  const start = parts.length > 1 ? read(parts[0], end.year) : end;
  // "Nov - Feb 2025": a start month after the end month belongs to the year before.
  const startHasYear = parts.length > 1 && /\d{4}/.test(parts[0]);
  if (!startHasYear && start !== end && start.month !== null && end.month !== null && start.month > end.month) start.year -= 1;
  const s = (start.year - FROM) * 12 + (start.month ?? 0);
  const e = (end.year - FROM) * 12 + (end.month ?? (parts.length > 1 ? 0 : 11)) + 1;
  return [s, Math.max(e, s + 1)];
}

// What the site shows: visible entries, most recent start first.
export const entries = timeline.filter((t) => !t.hidden).sort((a, b) => span(b.period)[0] - span(a.period)[0]);

// Where I've studied and worked, most recent first.
export const places = ["Shanghai University", "Ouisub", "TalTech", "Antoo", "Ubiq", "VivaTech", "Epitech", "B'Altech", "NEOMA Business School"];
