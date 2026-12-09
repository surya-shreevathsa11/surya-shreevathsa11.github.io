"use client";

import { useState } from "react";
import { faq } from "@/content/site";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="border-t border-line">
      {faq.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className={`faq-item border-b border-line ${isOpen ? "open" : ""}`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-[clamp(1.1rem,1.45vw,1.3rem)] font-[560] leading-[1.25] tracking-[-0.028em]"
              >
                {f.q}
                <span
                  aria-hidden="true"
                  className="faq-plus grid size-7 shrink-0 place-items-center rounded-full border border-line text-[15px] leading-none transition-all duration-500"
                >
                  +
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} className="faq-a" role="region">
              <div>
                <p className="max-w-[560px] pb-6 text-[15px] leading-relaxed text-muted">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
