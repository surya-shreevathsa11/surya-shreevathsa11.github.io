"use client";

import { useEffect, useRef, useState } from "react";

const NAME = "Surya";
const WORDS = ["DESIGN", "SOLDER", "FLASH", "SHIP"];
const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Easing curves (CSS cubic-bezier equivalents)
const EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EXPO_IN_OUT = "cubic-bezier(0.87, 0, 0.13, 1)";
const CUBIC_IN = "cubic-bezier(0.55, 0.055, 0.675, 0.19)";

/**
 * Launch screen, once per session (skipped for reduced motion):
 *  - top: a dot + a status word that scrambles through WORDS, and a 000-100 counter
 *  - bottom: a progress bar and the name in thin type; letters rise in and each
 *    one thickens (variable weight 100 -> 560) as progress passes it
 *  - progress follows real loading (fonts + above-the-fold images), never
 *    slower than ~0.9s
 *  - exit: letters lift and fade, the screen slides up with rounded bottom
 *    corners, and the page rises from 12vh below. The hero is already in its
 *    final state underneath (no second entrance).
 */
export default function Loader() {
  const [gone, setGone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!el || reduced || sessionStorage.getItem("launched")) {
      root.classList.add("hero-in");
      setGone(true);
      return;
    }

    root.classList.add("ld");
    window.scrollTo(0, 0);
    const word = el.querySelector<HTMLElement>(".ldr-word")!;
    const letters = [...word.querySelectorAll<HTMLElement>("span")];
    const num = el.querySelector<HTMLElement>(".ldr-n")!;
    const bar = el.querySelector<HTMLElement>(".ldr-bar i")!;
    const label = el.querySelector<HTMLElement>(".ldr-w b")!;
    const fades = [...el.querySelectorAll<HTMLElement>(".ldr-top, .ldr-bar")];
    const timers: number[] = [];
    let raf = 0;
    let cancelled = false;

    // --- real loading progress: fonts + above-the-fold images
    const imgs = [...document.querySelectorAll<HTMLImageElement>("main img")]
      .filter(
        (i) =>
          i.loading !== "lazy" &&
          i.getBoundingClientRect().top < window.innerHeight * 1.2,
      )
      .slice(0, 8);
    const jobs: Promise<unknown>[] = [
      document.fonts.ready,
      ...imgs.map((i) =>
        i.complete
          ? Promise.resolve()
          : new Promise((r) => {
              i.addEventListener("load", r, { once: true });
              i.addEventListener("error", r, { once: true });
            }),
      ),
    ];
    let loaded = 0;
    let target = 0;
    jobs.forEach((j) =>
      j.then(() => {
        loaded++;
        target = loaded / jobs.length;
      }),
    );
    timers.push(window.setTimeout(() => (target = 1), 900));

    // --- name letters rise in once the thin weight is available
    Promise.race([
      document.fonts.load(`100 100px ${getComputedStyle(word).fontFamily}`),
      new Promise((r) => setTimeout(r, 600)),
    ]).then(() => {
      if (cancelled) return;
      word.classList.add("ok");
      letters.forEach((s, i) =>
        s.animate(
          [{ transform: "translateY(105%)" }, { transform: "translateY(0)" }],
          {
            duration: 850,
            delay: i * 40,
            easing: EXPO_OUT,
            fill: "forwards",
          },
        ),
      );
    });

    // --- status word: scramble into the next word every 420ms
    let wordIdx = 0;
    let lastSwap = 0;
    let scrambleTimer = 0;
    const scrambleTo = (w: string) => {
      clearInterval(scrambleTimer);
      let n = 0;
      scrambleTimer = window.setInterval(() => {
        n++;
        label.textContent = w
          .split("")
          .map((c, i) =>
            i < n ? c : SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0],
          )
          .join("");
        if (n >= w.length) clearInterval(scrambleTimer);
      }, 30);
    };

    // --- progress loop
    let p = 0;
    let last = performance.now();
    const t0 = last;
    const tick = (now: number) => {
      const frames = Math.min(30, (now - last) / 16.7);
      last = now;
      const timeCap = Math.min(1, (now - t0) / 650);
      const goal = Math.min(target, timeCap);
      p += (goal - p) * (1 - Math.pow(0.8, frames));
      if (goal === 1 && p > 0.99) p = 1;

      num.textContent = String(Math.round(p * 100)).padStart(3, "0");
      bar.style.transform = `scaleX(${p})`;
      letters.forEach((s, i) => {
        const k = Math.min(1, Math.max(0, p * (letters.length + 1.5) - i));
        const w = String(Math.round((100 + 460 * k) / 20) * 20);
        if (s.dataset.w !== w) {
          s.dataset.w = w;
          s.style.fontWeight = w;
        }
      });
      if (now - lastSwap > 420) {
        lastSwap = now;
        wordIdx = (wordIdx + 1) % WORDS.length;
        scrambleTo(WORDS[wordIdx]);
      }

      if (p < 1) raf = requestAnimationFrame(tick);
      else exit();
    };
    raf = requestAnimationFrame(tick);

    // --- exit choreography (seconds from exit start)
    const exit = () => {
      clearInterval(scrambleTimer);
      label.textContent = "READY";
      sessionStorage.setItem("launched", "1");

      // the hero plays its own entrance underneath, starting 0.2s in
      timers.push(window.setTimeout(() => root.classList.add("hero-in"), 200));

      letters.forEach((s, i) =>
        s.animate(
          [
            { transform: "translateY(0)", opacity: 1 },
            { transform: "translateY(-30%)", opacity: 0 },
          ],
          { duration: 450, delay: i * 25, easing: CUBIC_IN, fill: "forwards" },
        ),
      );
      fades.forEach((f) =>
        f.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 300,
          fill: "forwards",
        }),
      );
      el.animate(
        [
          { transform: "translateY(0)", clipPath: "inset(0 0 0 0 round 0)" },
          {
            transform: "translateY(-100%)",
            clipPath: "inset(0 0 0 0 round 0 0 48px 48px)",
          },
        ],
        { duration: 850, delay: 200, easing: EXPO_IN_OUT, fill: "forwards" },
      );
      const main = document.getElementById("main");
      main?.animate(
        [
          { transform: `translateY(${window.innerHeight * 0.12}px)` },
          { transform: "translateY(0)" },
        ],
        { duration: 850, delay: 400, easing: EXPO_OUT, fill: "backwards" },
      );
      timers.push(
        window.setTimeout(() => {
          root.classList.remove("ld");
          setGone(true);
        }, 1250),
      );
    };

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearInterval(scrambleTimer);
      timers.forEach(clearTimeout);
      root.classList.remove("ld");
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={ref} aria-hidden="true" className="ldr">
      <div className="ldr-top">
        <span className="ldr-w">
          <i />
          <b>DESIGN</b>
        </span>
        <span className="ldr-n tabular-nums">000</span>
      </div>
      <div className="ldr-bot">
        <div className="ldr-bar">
          <i />
        </div>
        <div className="ldr-word">
          {NAME.split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
