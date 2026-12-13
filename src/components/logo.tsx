// The site's mark: the LinkedIn banner in a square. Offset bars in the brand blues,
// and the lime bar of DATA* at the end. Square, straight, no radius.
export function Logo({ className = "h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden>
      <rect width="20" height="20" className="fill-ink" />
      <rect x="3" y="4" width="11" height="2.6" className="fill-blue" />
      <rect x="7" y="8.7" width="10" height="2.6" className="fill-sky" />
      <rect x="3" y="13.4" width="7" height="2.6" className="fill-blue" />
      <rect x="12" y="13.4" width="5" height="2.6" className="fill-lime" />
    </svg>
  );
}
