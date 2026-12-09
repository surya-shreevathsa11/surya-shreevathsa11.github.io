"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sticky stacked cards: as the next card slides over, the one beneath
 * scales down slightly and dims (driven by --s and --d on each card).
 */
export default function WorkStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...box.querySelectorAll<HTMLElement>(".wkc")];
    let raf = 0;
    const update = () => {
      raf = 0;
      for (let i = 0; i < cards.length - 1; i++) {
        const cur = cards[i].getBoundingClientRect();
        const next = cards[i + 1].getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(0, 1 - (next.top - cur.top) / cur.height),
        );
        cards[i].style.setProperty("--s", String(1 - p * 0.06));
        cards[i].style.setProperty("--d", String(p * 0.6));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="grid gap-6 md:gap-[40px]">
      {children}
    </div>
  );
}
