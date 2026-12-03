import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  id,
  designator,
  title,
  children,
}: {
  id: string;
  designator: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <Reveal>
        <div className="mb-8 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="font-mono text-xs uppercase tracking-[0.18em] text-copper"
          >
            {designator}
          </span>
          <h2
            id={`${id}-heading`}
            className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {title}
          </h2>
          <span
            aria-hidden="true"
            className="relative h-px flex-1 bg-copper/60 after:absolute after:right-0 after:top-1/2 after:size-1.5 after:-translate-y-1/2 after:rounded-full after:bg-copper"
          />
        </div>
        {children}
      </Reveal>
    </section>
  );
}
