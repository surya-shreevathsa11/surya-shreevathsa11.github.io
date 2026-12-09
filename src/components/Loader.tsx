"use client";

import { useEffect, useRef, useState } from "react";

const NAME = "Surya";

/**
 * Black launch screen: a counter runs to 100, a red line draws across and the
 * name rises in; then the screen wipes upward and the hero plays its entrance
 * (by adding `hero-in` to <html>). Once per session; skipped for reduced motion.
 */
export default function Loader() {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"run" | "out" | "gone">("run");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || sessionStorage.getItem("launched")) {
      root.classList.add("hero-in");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("gone");
      return;
    }
    document.body.style.overflow = "hidden";
    const t0 = performance.now();
    const dur = 1500;
    let raf = 0;
    const timers: number[] = [];
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      setN(Math.round(e * 100));
      ref.current?.style.setProperty("--p", String(e));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        timers.push(
          window.setTimeout(() => {
            sessionStorage.setItem("launched", "1");
            setPhase("out");
            root.classList.add("hero-in");
            document.body.style.overflow = "";
          }, 250),
          window.setTimeout(() => setPhase("gone"), 1300),
        );
      }
    };
    raf = requestAnimationFrame(tick);
    requestAnimationFrame(() => ref.current?.style.setProperty("--ny", "0%"));
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`loader ${phase === "out" ? "out" : ""}`}
    >
      <div className="flex items-center justify-between px-[clamp(16px,2.2vw,32px)] pt-6 font-mono text-[11px] uppercase tracking-[0.08em]">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          Booting
        </span>
        <span className="tabular-nums">{n}</span>
      </div>
      <div className="absolute inset-x-[clamp(16px,2.2vw,32px)] top-[61%] h-px bg-accent/40">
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
