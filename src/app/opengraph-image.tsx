import { ImageResponse } from "next/og";

// The preview shown when the site is shared (LinkedIn, WhatsApp, Slack...): the logo, the name, one line.
export const alt = "Sacha Mairesse: startups, tech and venture capital";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#141011";
const BLUE = "#3a6cfa";
const SKY = "#c3d5ff";
const LIME = "#c4db5b";

// The site's mark, drawn with boxes (same proportions as components/logo.tsx, 20 units = 120px).
function Mark() {
  const u = 6;
  const bar = (x: number, y: number, w: number, color: string) => (
    <div style={{ position: "absolute", left: x * u, top: y * u, width: w * u, height: 2.6 * u, background: color }} />
  );
  return (
    <div style={{ position: "relative", display: "flex", width: 20 * u, height: 20 * u, background: INK, border: `2px solid ${SKY}33` }}>
      {bar(3, 4, 11, BLUE)}
      {bar(7, 8.7, 10, SKY)}
      {bar(3, 13.4, 7, BLUE)}
      {bar(12, 13.4, 5, LIME)}
    </div>
  );
}

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: INK, color: "white", padding: 80 }}>
        <Mark />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>Sacha Mairesse</div>
          <div style={{ fontSize: 36, color: SKY, marginTop: 16 }}>Startups, tech and venture capital</div>
        </div>
        <div style={{ display: "flex", height: 8, width: 240, background: LIME }} />
      </div>
    ),
    size,
  );
}
