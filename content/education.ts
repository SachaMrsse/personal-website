// Studies, newest first. Facts come from the CV and from Sacha.

export type Stop = {
  period: string;
  school: string;
  program: string;
  city: string;
  country: string;
  points: string[];
  logo: string; // grainy tile in public/org
  links: { label: string; href: string }[]; // programme page first; links starting with "/" stay on the site
  main?: boolean; // the home school, shown first and larger
  // TODO(Sacha): paste the recommendation text here (author and role are already set).
  recommendation?: { quote: string; author: string; role: string };
};

export const education: Stop[] = [
  {
    period: "Sep 2026 - Jan 2027",
    school: "Shanghai University (UTSEUS)",
    logo: "/marks/shanghai.png",
    program: "Dual Master's, Innovation & Entrepreneurship",
    city: "Shanghai",
    country: "China",
    points: ["Company visits to IKEA China and ZucZug. La French Tech Shanghai, Founders Pitch, Green Next."],
    links: [
      { label: "Programme", href: "https://utseus.shu.edu.cn/en/Education_en/IE2_for_master.htm" },
      { label: "See the OpenClaw hackathon", href: "/projects#openclaw" },
    ],
  },
  {
    period: "Feb - Jun 2025",
    school: "TalTech",
    logo: "/marks/taltech.png",
    program: "Erasmus Exchange, Business & Management",
    city: "Tallinn",
    country: "Estonia",
    points: [
      "Financial modelling, money & financial institutions, entrepreneurship & business planning.",
      "Featured in a TalTech news article on student founders, for Antoo.",
    ],
    links: [
      { label: "School", href: "https://taltech.ee/en" },
      { label: "TalTech article", href: "https://taltech.ee/en/news/startup-founders-and-future-builders-how-taltech-sbg-empowers-entrepreneurial-students" },
    ],
  },
  {
    period: "Sep 2023 - Jan 2024",
    school: "Epitech",
    logo: "/marks/epitech.png",
    program: "Web Development Certificate",
    city: "Paris",
    country: "France",
    points: ["HTML & CSS, SQL, PHP and JavaScript."],
    // TODO(Sacha): the official page of the exact programme, if you have it.
    links: [{ label: "School", href: "https://www.epitech.eu" }],
  },
  {
    period: "Sep 2022 - Aug 2027",
    school: "NEOMA Business School",
    logo: "/marks/neoma.png",
    program: "Master in Technology Management (TEMA), M2",
    city: "Paris, then Reims",
    country: "France",
    points: [
      "My home school. Now in M2, the final year; the degree is equivalent to the Grande École programme (PGE).",
      "Incubated Antoo at NEOMA StartupLab, the school's startup incubator.",
      "Digital Transformation track, SQL and Python electives. GPA 3.6/4.0.",
    ],
    links: [
      { label: "Programme", href: "https://neoma-bs.com/programmes/tema" },
      { label: "Antoo, incubated at NEOMA StartupLab", href: "https://startuplab.neoma-bs.fr/fr/" },
      { label: "See the Antoo project", href: "/projects#antoo" },
    ],
    main: true,
  },
];
