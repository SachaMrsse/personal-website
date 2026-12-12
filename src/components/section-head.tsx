import type { ReactNode } from "react";

// Section header: a ruled row with a marker (A, B, C... on the home page), the name, and an optional note.
export function SectionHead({ n, label, note }: { n: string; label: ReactNode; note?: ReactNode }) {
  return (
    <div className="frame gutter label flex items-center justify-between border-b border-line py-3 text-muted">
      <span>
        <span className="text-accent">[{n}]</span> {label}
      </span>
      {note && <span>{note}</span>}
    </div>
  );
}
