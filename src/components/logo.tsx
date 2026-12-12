// The site's mark. Drafts are compared at /lab (dev only); MARK picks the one used everywhere.
// All stay in the site's language: square, straight, ink + one blue, no radius.
export type Mark = "banner" | "motion" | "knight" | "horizon" | "window" | "rise";
export const MARK: Mark = "banner";

export function Logo({ className = "h-5", mark = MARK }: { className?: string; mark?: Mark }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden>
      {mark === "banner" && (
        // The LinkedIn banner in a square: offset bars in the brand blues, and the lime bar of DATA* at the end.
        <>
          <rect width="20" height="20" className="fill-ink" />
          <rect x="3" y="4" width="11" height="2.6" className="fill-blue" />
          <rect x="7" y="8.7" width="10" height="2.6" className="fill-sky" />
          <rect x="3" y="13.4" width="7" height="2.6" className="fill-blue" />
          <rect x="12" y="13.4" width="5" height="2.6" className="fill-lime" />
        </>
      )}
      {mark === "motion" && (
        // A block moving fast, with its motion-blur trail: life in motion (the 23 photos), rendered as data.
        <>
          <rect x="0" y="6.5" width="11" height="1.6" className="fill-current" opacity="0.25" />
          <rect x="3.5" y="9.2" width="7.5" height="1.6" className="fill-current" opacity="0.5" />
          <rect x="7" y="11.9" width="4" height="1.6" className="fill-current" opacity="0.8" />
          <rect x="12" y="6" width="8" height="8" className="fill-blue" />
        </>
      )}
      {mark === "knight" && (
        // A knight's move on a 3 x 3 board: the chess I learned when my body couldn't keep up.
        <>
          {[0, 1, 2].flatMap((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={c * 7} y={r * 7} width="6" height="6" className="fill-current" opacity={r === 2 && c === 0 ? 1 : 0.14} />
            )),
          )}
          <rect x="7" y="0" width="6" height="6" className="fill-blue" />
        </>
      )}
      {mark === "horizon" && (
        // A sun over a horizon: landscapes, travel, the next place.
        <>
          <rect x="6" y="2" width="8" height="8" className="fill-current" />
          <rect x="0" y="13" width="20" height="2.4" className="fill-blue" />
          <rect x="4" y="17.6" width="12" height="1.2" className="fill-current" opacity="0.35" />
        </>
      )}
      {mark === "window" && (
        // The intro's window: a frame opening onto one blue field.
        <>
          <path d="M1 1h18v18H1z" fill="none" strokeWidth="2" className="stroke-current" />
          <rect x="6" y="6" width="8" height="8" className="fill-blue" />
        </>
      )}
      {mark === "rise" && (
        // Previous draft: three bars rising 2, 3, 5 in a square.
        <>
          <rect width="20" height="20" className="fill-current" />
          <rect x="4" y="11.2" width="3" height="4.8" className="fill-bg" />
          <rect x="8.5" y="8.8" width="3" height="7.2" className="fill-bg" />
          <rect x="13" y="4" width="3" height="12" className="fill-blue" />
        </>
      )}
    </svg>
  );
}
