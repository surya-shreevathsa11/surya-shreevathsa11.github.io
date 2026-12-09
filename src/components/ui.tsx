import type { ReactNode } from "react";

export function ArrowIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Pill button with a round arrow badge on the right. */
export function Pill({
  href,
  children,
  tone = "dark",
  size = "md",
  download,
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light" | "accent" | "cream";
  size?: "sm" | "md";
  download?: boolean;
  external?: boolean;
  className?: string;
}) {
  const tones = {
    dark: "bg-ink text-white hover:bg-ink-2",
    light: "bg-white text-ink hover:bg-paper",
    cream: "bg-panel text-brown hover:bg-white",
    accent: "bg-accent text-white hover:brightness-110",
  }[tone];
  const badge =
    tone === "accent" ? "bg-white text-accent" : "bg-accent text-white";
  const dims =
    size === "sm"
      ? "h-[42px] pl-[18px] pr-[6px] text-[13.5px]"
      : "h-[52px] pl-[22px] pr-[7px] text-[14.5px]";
  const badgeDims = size === "sm" ? "size-[30px]" : "size-[38px]";
  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center gap-3 rounded-full font-semibold tracking-[-0.014em] transition-[background,filter] duration-300 ${dims} ${tones} ${className}`}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span className={`arrow ${badgeDims} ${badge}`}>
        <ArrowIcon />
      </span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Splits text into masked lines that slide up when the parent gets `.in`. */
export function Lines({
  lines,
  className = "",
  stagger = 0.08,
}: {
  lines: ReactNode[];
  className?: string;
  stagger?: number;
}) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className={`ln ${className}`}>
          <span style={{ transitionDelay: `${i * stagger}s` }}>{l}</span>
        </span>
      ))}
    </>
  );
}
