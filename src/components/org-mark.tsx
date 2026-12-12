import Image from "next/image";

// Square mark for a company or school. Every logo is shown the same way, paper on an ink ground with film grain,
// so the page stays calm; its real colours fade in when the row is hovered (the row needs `group`).
// Without a logo: the initial, in accent.
export function OrgMark({ name, logo, className = "size-12" }: { name: string; logo?: string; className?: string }) {
  return (
    <span aria-hidden className={`relative grid shrink-0 place-items-center overflow-hidden bg-ink ${className}`}>
      {logo ? (
        <>
          <Image src={logo} alt="" fill sizes="64px" className="object-cover" />
          <Image
            src={logo.replace(/\.png$/, "-color.png")}
            alt=""
            fill
            sizes="64px"
            className="object-cover opacity-0 transition-opacity duration-500 ease-(--ease-out-soft) group-hover:opacity-100"
          />
        </>
      ) : (
        <span className="display text-display-s text-sky">{name[0]}</span>
      )}
    </span>
  );
}
