import { processSteps } from "@/content/site";
import InView from "./InView";
import SectionHead from "./SectionHead";

const pad = (n: number) => String(n).padStart(2, "0");

/*
 * Four small line drawings, one per step. Flat strokes only: ink for the
 * drawing, one accent for the detail that matters. No gradients or fills.
 */
function Glyph({ step }: { step: number }) {
  const ink = "currentColor";
  const acc = "#ff4d1f";
  const common = {
    viewBox: "0 0 160 72",
    width: 160,
    height: 72,
    fill: "none",
    stroke: ink,
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "overflow-visible",
  };
  if (step === 0) {
    // requirements: a checklist
    return (
      <svg {...common}>
        {[10, 34, 58].map((y, i) => (
          <g key={y}>
            <rect x="4" y={y - 8} width="14" height="14" rx="2" />
            {i < 2 && (
              <path
                d={`m7 ${y - 1} 3.2 3.4 6-7`}
                stroke={acc}
                strokeWidth="2"
              />
            )}
            <path d={`M30 ${y - 1}h${[96, 78, 54][i]}`} />
          </g>
        ))}
      </svg>
    );
  }
  if (step === 1) {
    // design: a schematic with a resistor and a capacitor
    return (
      <svg {...common}>
        <path d="M4 36h34" />
        <path d="M38 36l5-12 10 24 10-24 10 24 10-24 5 12" stroke={acc} />
        <path d="M88 36h26" />
        <path d="M114 20v32M126 20v32" />
        <path d="M126 36h30" />
        <circle cx="4" cy="36" r="3" fill="currentColor" stroke="none" />
        <circle cx="156" cy="36" r="3" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (step === 2) {
    // build: traces and pads on a board
    return (
      <svg {...common}>
        <path d="M6 14h40l16 16h34l14 14h38" />
        <path d="M6 36h28l12 12h28" />
        <path d="M6 58h60l14-14" stroke={acc} />
        <path d="M80 44h22l12-12h42" />
        {[
          [6, 14],
          [6, 36],
          [6, 58],
          [150, 44],
          [150, 32],
        ].map(([cx, cy]) => (
          <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="4" fill="#f4f2ee" />
        ))}
        <circle cx="80" cy="44" r="4" fill="#f4f2ee" stroke={acc} />
      </svg>
    );
  }
  // launch and support: a clean square wave with a marker on the last edge
  return (
    <svg {...common}>
      <path d="M4 52h22V20h24v32h24V20h24v32h22V20h12" />
      <path d="M144 20v-14" stroke={acc} />
      <circle cx="144" cy="6" r="3" fill={acc} stroke="none" />
    </svg>
  );
}

export default function Process() {
  return (
    <section aria-labelledby="proc-heading" className="wrap pb-28">
      <SectionHead
        id="proc-heading"
        title="First call to working build"
        right={
          <p className="text-[15px] leading-snug text-ink-2">
            The same four steps for a firmware module, a board or a website.
            Bigger builds are scoped in the first step.
          </p>
        }
      />
      <InView className="grid border-t border-ink/80 md:grid-cols-4">
        {processSteps.map((s, i) => (
          <div
            key={s.title}
            className={`rv relative flex flex-col border-b border-line py-8 md:min-h-[360px] md:border-b-0 md:py-10 ${
              i > 0 ? "md:border-l md:border-line md:pl-8" : ""
            } ${i < 3 ? "md:pr-8" : ""}`}
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            {/* node on the rail */}
            <span
              aria-hidden="true"
              className="absolute -top-[5px] size-[9px] rounded-full bg-ink md:-top-[5px]"
              style={{ left: i > 0 ? "calc(2rem - 4px)" : "-1px" }}
            />
            <p className="font-mono text-[12px] text-dim">
              {pad(i + 1)} / {s.step}
            </p>
            <div className="mt-10 text-ink">
              <Glyph step={i} />
            </div>
            <h3 className="mt-auto pt-12 text-[clamp(2rem,2.8vw,2.7rem)] font-[620] leading-[0.95] tracking-[-0.06em]">
              {s.title}
            </h3>
            <p className="mt-3 max-w-[280px] text-[15px] leading-snug text-muted">
              {s.text}
            </p>
          </div>
        ))}
      </InView>
    </section>
  );
}
