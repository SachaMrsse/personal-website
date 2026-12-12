// Who I am, in one place. Sources: CV (EN, 2027), LinkedIn profile and posts.

export const profile = {
  name: "Sacha Mairesse",
  shortName: "Sacha",
  role: "Final-year student, looking for an end-of-studies internship",
  location: "Paris, now in Shanghai",
  keyFacts: [
    { label: { en: "Studying", fr: "Études" }, value: { en: "Master in Tech & Management, NEOMA", fr: "Master Tech & Management, NEOMA" }, href: "https://neoma-bs.com/programmes/tema" },
    { label: { en: "Exchange", fr: "Échange" }, value: { en: "Dual Master, Shanghai University", fr: "Double Master, Shanghai University" }, href: "https://utseus.shu.edu.cn/en/Education_en/IE2_for_master.htm" },
    { label: { en: "Based in", fr: "Basé à" }, value: { en: "Paris, now in Shanghai", fr: "Paris, actuellement à Shanghai" } },
    { label: { en: "Citizen", fr: "Nationalités" }, value: { en: "France & New Zealand", fr: "France & Nouvelle-Zélande" } },
  ],
  intro:
    "I'm Sacha, a final-year student who has spent three years in startups and small companies, including my own. I'm looking for an end-of-studies internship in a large company with real impact.",
  email: "sacha.mrsse@gmail.com",
  // Public CV (no phone number). Every "Download CV" link stays hidden while this is null:
  // drop the PDF at public/cv/sacha-mairesse-cv.pdf, then set the path "/cv/sacha-mairesse-cv.pdf".
  cv: null as string | null,
  links: {
    linkedin: "https://www.linkedin.com/in/sacha-mairesse",
    github: "https://github.com/SachaMrsse",
  },
};

export const about = {
  lead: "My path hasn't been a straight line, and I like it that way.",
  paragraphs: [
    "I'm finishing a Master of Technology Management at NEOMA Business School, on a dual degree at Shanghai University until January 2027. Before that came an Erasmus semester at TalTech in Estonia and a web development certificate at Epitech.",
    "For three years I've worked in startups and small companies in France, always somewhere between customers, product and data: managing client accounts at an AI SaaS, rebuilding a company's accounting records into its first KPI dashboards, closing a B2B deal from a first LinkedIn message to signature.",
    "I also co-founded Antoo, a platform that helps entrepreneurs find the right co-founder. Having been on the founder side, I now pay as much attention to the questions investors ask as to the pitch itself.",
    "Next step: my end-of-studies internship. I've seen startups, small companies and my own; now I want to learn how a large company with real impact works, to get the full spectrum. After that, I plan to do an MSc in Finance, and in the meantime I'm teaching myself the foundations of computer science and AI engineering, because I love it.",
    "Away from the screen, I've slowly picked chess back up (on chess.com), and I've found a real passion in poker: taking risks and getting rewarded, losing, bluffing and getting bluffed, playing the maths and playing the feel, reading the people around the table.",
  ],
  facts: [
    { label: "Based in", value: "Paris, now in Shanghai" },
    { label: "Citizen", value: "New Zealand & France" },
    { label: "Languages", value: "French, English, Mandarin (beginner)" },
    { label: "Outside work", value: "Hiking, history & geopolitics, travel" },
    { label: "Games", value: "Chess (back on chess.com), poker" },
    { label: "Learning", value: "Computer science & AI engineering, on my own" },
  ],
};

