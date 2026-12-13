import Image from "next/image";

// Square mark for a company or school, always in its real colours.
// Without a logo: the initial, in accent.
export function OrgMark({ name, logo, className = "size-12" }: { name: string; logo?: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative grid shrink-0 place-items-center overflow-hidden bg-ink ring-1 ring-line ${className}`}
    >
      {logo ? (
        <Image src={logo} alt="" fill sizes="80px" className="object-cover" />
      ) : (
        <span className="display text-display-s text-sky">{name[0]}</span>
      )}
    </span>
  );
}
