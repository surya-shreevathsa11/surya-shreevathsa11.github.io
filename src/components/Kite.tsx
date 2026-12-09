"use client";

import { useEffect, useRef } from "react";

/** A kite that bobs in the wind and drifts with scroll, string trailing down. */
export default function Kite({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.parentElement!.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      el.style.transform = `translate(${(p - 0.5) * -80}px, ${(p - 0.5) * -120}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      <svg
        width="180"
        height="420"
        viewBox="0 0 180 420"
        className="overflow-visible"
      >
        <path
          d="M60 92 C 90 180, 40 250, 120 330 S 150 400, 260 520"
          fill="none"
          stroke="#ff4d1f"
          strokeOpacity=".55"
          strokeWidth="1.2"
        />
        <g className="kite">
          <path d="M60 0 98 46 60 92 22 46Z" fill="#ff4d1f" />
          <path d="M60 0 60 92M22 46h76" stroke="#ffd2b8" strokeWidth="1.5" />
          <path d="M60 0 98 46 60 46Z" fill="#e98a33" />
          <circle cx="60" cy="46" r="6" fill="#ffd2b8" />
          <path d="M52 92 60 104 68 92" fill="#e98a33" />
        </g>
      </svg>
    </div>
  );
}
