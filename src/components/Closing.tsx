import { availability, identity, portrait } from "@/content/site";
import InView from "./InView";
import { Pill } from "./ui";

/**
 * Hairline circuit traces: flat strokes, a few pads and vias, one accent run.
 * Fades out toward the top so the heading stays clean.
 */
function Traces() {
  const line = "rgba(244,242,238,0.13)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 640"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(to_top,#000_0%,#000_50%,transparent_88%)]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g stroke={line} strokeWidth="1.5">
        <path d="M0 600H150L200 550H430L490 490H800" />
        <path d="M0 540H90L130 500H300L360 440H620L680 380H800" />
        <path d="M0 480H60L110 430H250L310 370H520L570 320H800" />
        <path d="M0 420H120L170 370H330L390 310H470L520 260H800" />
        <path d="M0 360H40L90 310H210L260 260H380" />
        <path d="M220 640V610L260 570H520L560 530H800" />
        <path d="M600 640V590L640 550H800" />
        <path d="M110 640V600" />
        <path d="M0 300H80L120 260H190" />
      </g>
      <path
        d="M0 570H110L170 510H360L420 450H700L760 390H800"
        stroke="#ff4d1f"
        strokeOpacity="0.7"
        strokeWidth="1.8"
      />
      <g fill="#1b1a18" stroke={line} strokeWidth="1.5">
        {[
          [150, 600],
          [490, 490],
          [300, 500],
          [620, 440],
          [250, 430],
          [520, 320],
          [330, 370],
          [520, 570],
          [190, 260],
          [380, 260],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
        ))}
      </g>
      <g fill="#1b1a18" stroke="#ff4d1f" strokeWidth="1.8">
        <circle cx="110" cy="570" r="5.5" />
        <circle cx="700" cy="450" r="5.5" />
      </g>
      <g fill={line} stroke="none">
        {[
          [60, 480],
          [90, 540],
          [170, 370],
          [470, 310],
          [680, 380],
          [570, 530],
        ].map(([x, y]) => (
          <circle key={`v${x}-${y}`} cx={x} cy={y} r="2.5" />
        ))}
      </g>
    </svg>
  );
}

export default function Closing() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="wrap grid gap-3 pb-6 lg:grid-cols-[1.2fr_1fr]"
    >
      <InView className="rv relative flex min-h-[560px] flex-col overflow-hidden rounded-[20px] bg-ink p-[clamp(24px,3vw,44px)] text-white lg:min-h-[640px]">
        <Traces />
        <h2
          id="contact-heading"
          className="relative text-[clamp(3rem,6.1vw,5.5rem)] font-[580] leading-[0.92] tracking-[-0.058em]"
        >
          Your next build starts with{" "}
          <em className="not-italic text-accent">one short email.</em>
        </h2>
        <div className="relative mt-auto flex flex-wrap items-end justify-between gap-6 pt-16">
          <Pill href={`mailto:${identity.email}`} tone="accent">
            Write to me
          </Pill>
          <div className="font-mono text-[12px] leading-relaxed">
            <p className="flex items-center gap-2">
              <span className="live" aria-hidden="true" />
              {availability}
            </p>
            <a
              href={`mailto:${identity.email}`}
              className="text-white/60 hover:text-white"
            >
              {identity.email}
            </a>
            <p className="mt-2 flex gap-4 text-white/60">
              <a
                href={identity.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="hover:text-white"
              >
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={identity.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="hover:text-white"
              >
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </InView>

      {/* The portrait is large and set high: head in the upper half, shoulders
          running off the bottom edge, with the big name behind it. */}
      <InView className="rv hero relative min-h-[520px] overflow-hidden rounded-[20px] lg:min-h-[640px]">
        <div className="hero-glow" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="hero-name pointer-events-none absolute inset-x-0 top-[6%] select-none text-center !text-[clamp(6rem,14.5vw,14rem)] text-white/[0.16]"
        >
          SURYA
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portrait.src}
          alt=""
          width={portrait.width}
          height={portrait.height}
          loading="lazy"
          className="absolute left-1/2 top-[3%] h-[132%] w-auto max-w-none -translate-x-1/2"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[rgba(13,8,5,0.45)] to-transparent"
        />
        <p className="absolute bottom-5 left-5 right-5 font-martian text-[11px] uppercase tracking-[0.08em] text-white/85">
          Embedded systems engineer
        </p>
      </InView>
    </section>
  );
}
