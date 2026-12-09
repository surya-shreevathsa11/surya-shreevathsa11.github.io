"use client";

import { useEffect, useRef, useState } from "react";

const NAME = "Surya";
const COUNT_MS = 1400; // counter 0 -> 100
const HOLD_MS = 200; // pause at 100
const WIPE_MS = 900; // loader slides up (keep in sync with .loader.out)
const HERO_AT = 300; // hero entrance starts this far into the wipe

/**
 * Black launch screen: a counter runs to 100, a red line draws across and the
 * name rises in; then the screen slides up and the hero plays its entrance
 * (by adding `hero-in` to <html>). Once per session; skipped for reduced motion.
 * Everything animates with transform/opacity only, and the counter is written
 * straight to the DOM, so the main thread stays free while it runs.
 */
export default function Loader() {
  const [gone, setGone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!el || reduced || sessionStorage.getItem("launched")) {
      root.classList.add("hero-in");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGone(true);
      return;
    }
    const timers: number[] = [];
    let raf = 0;
    const t0 = performance.now();
    el.classList.add("run");
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / COUNT_MS);
      const e = 1 - Math.pow(1 - t, 3);
      if (numRef.current)
        numRef.current.textContent = String(Math.round(e * 100));
      el.style.setProperty("--p", e.toFixed(4));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      timers.push(
        window.setTimeout(() => {
          sessionStorage.setItem("launched", "1");
          el.classList.add("out");
          timers.push(
            window.setTimeout(() => root.classList.add("hero-in"), HERO_AT),
            window.setTimeout(() => setGone(true), WIPE_MS + 100),
          );
        }, HOLD_MS),
      );
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={ref} aria-hidden="true" className="loader">
      <div className="flex items-center justify-between px-[clamp(16px,2.2vw,32px)] pt-6 font-mono text-[11px] uppercase tracking-[0.08em]">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          Booting
        </span>
        <span ref={numRef} className="tabular-nums">
          0
        </span>
      </div>
      <div className="absolute inset-x-[clamp(16px,2.2vw,32px)] top-[61%] h-px bg-accent/30">
        <div className="loader-line h-full bg-accent" />
      </div>
      <div className="absolute bottom-0 left-[clamp(16px,2.2vw,32px)] overflow-hidden">
        <p className="loader-name text-[clamp(6rem,24vw,22rem)] font-semibold leading-[0.8] tracking-[-0.06em]">
          {NAME}
        </p>
      </div>
    </div>
  );
}
