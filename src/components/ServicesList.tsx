"use client";

import { Fragment, useState } from "react";
import { serviceImages, serviceShort, services } from "@/content/site";
import ImageVisual from "./ImageVisual";

const GROUP_LABEL = {
  primary: "Embedded systems",
  secondary: "Web and apps",
} as const;

export default function ServicesList() {
  const [active, setActive] = useState(0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-[clamp(24px,3vw,48px)]">
      <ol className="border-t border-ink/80">
        {services.map((s, i) => (
          <Fragment key={s.id}>
            {(i === 0 || services[i - 1].group !== s.group) && (
              <li
                aria-hidden="true"
                className="flex items-center gap-3 border-b border-line pb-3 pt-6 font-martian text-[11px] uppercase tracking-[0.1em] text-dim"
              >
                <span
                  className={`size-2 rounded-full ${s.group === "primary" ? "bg-accent" : "border border-ink/40"}`}
                />
                {GROUP_LABEL[s.group]}
              </li>
            )}
            <li
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[48px_1fr] items-start gap-x-4 gap-y-2 border-b border-line py-5 md:grid-cols-[60px_minmax(0,1fr)_minmax(0,300px)] md:items-center md:gap-8"
            >
              <span className="pt-2 font-mono text-[12px] text-dim md:pt-0">
                {pad(i + 1)}
                <span className="ml-2 opacity-50">↘</span>
              </span>
              <h3
                className={`text-[clamp(2.2rem,4.5vw,4.06rem)] font-[620] leading-[0.92] tracking-[-0.065em] transition-colors duration-300 ${
                  active === i ? "text-ink" : "text-ink md:text-ink/35"
                } group-hover:text-ink`}
              >
                {serviceShort[s.id]}
              </h3>
              <div className="col-start-2 md:col-start-auto">
                <p className="text-[14px] leading-snug text-muted">
                  <span className="sr-only">{s.title}. </span>
                  {s.description}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-dim">
                  {s.tags}
                </p>
              </div>
            </li>
          </Fragment>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-[110px] overflow-hidden rounded-[20px] bg-sand">
          <div className="relative aspect-[5/4]">
            {services.map((s, i) => (
              <div
                key={s.id}
                aria-hidden={active !== i}
                className={`absolute inset-0 transition-all duration-700 ${
                  active === i
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-[1.04] opacity-0"
                }`}
              >
                <ImageVisual image={serviceImages[s.id]} />
              </div>
            ))}
          </div>
          <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[11px] tabular-nums text-ink backdrop-blur">
            {pad(active + 1)} / {pad(services.length)}
          </span>
        </div>
      </div>
    </div>
  );
}
