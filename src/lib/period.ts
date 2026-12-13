import type { L } from "@/components/t";

// Periods are written once, in English ("Sep 2025 - Jan 2026", "Jan - Jul 2026", "From Jan 2027", "2024 - 2026"),
// and shown in each language by this function.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

type Part = { month?: number; year?: number };

function read(text: string): Part {
  const m = text.match(/^([A-Z][a-z]{2})?\s*(\d{4})?$/);
  return { month: m?.[1] ? MONTHS.indexOf(m[1]) : undefined, year: m?.[2] ? Number(m[2]) : undefined };
}

function zh(text: string): string {
  const from = text.startsWith("From ");
  const parts = text.replace(/^From\s+/, "").split(/\s+-\s+/).map(read);
  const end = parts[parts.length - 1];
  // A start without a year takes the end's year, or the year before when its month comes later ("Nov - Feb 2025").
  const yearOf = (p: Part) =>
    p.year ?? (p !== end && p.month !== undefined && end.month !== undefined && p.month > end.month ? end.year! - 1 : end.year);
  const shown = parts.map((p, i) => {
    const year = yearOf(p);
    if (p.month === undefined) return `${year}`;
    // the end of a range inside one year drops the year: 2026年1月 - 7月
    const sameYear = i > 0 && parts[0].month !== undefined && yearOf(parts[0]) === year;
    return sameYear ? `${p.month + 1}月` : `${year}年${p.month + 1}月`;
  });
  return shown.join(" - ") + (from ? "起" : "");
}

export function period(text: string): L {
  const fr = text.replace(/^From /, "À partir de ").replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) => FR[MONTHS.indexOf(m)]);
  return { en: text, fr, zh: zh(text) };
}
