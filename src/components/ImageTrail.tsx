"use client";

import { useEffect, useRef } from "react";
import { skills } from "@/content/site";

const SIZE = 116; // circle diameter, px

// Colour pairs cycled across the tiles
const PALETTE = [
  { bg: "#ff4d1f", fg: "#ffffff" },
  { bg: "#0e0e0e", fg: "#f4f2ee" },
  { bg: "#e98a33", fg: "#1d0902" },
  { bg: "#fffaf5", fg: "#0e0e0e" },
  { bg: "#1d0902", fg: "#ffb27a" },
  { bg: "#f6ece3", fg: "#bd5105" },
  { bg: "#2a2927", fg: "#ffffff" },
  { bg: "#ffd2b8", fg: "#1d0902" },
];

const SHORT: Record<string, string> = {
  "Electronics and hardware": "Hardware",
  Communication: "Comms",
};

// Every skill from the résumé, with its group as the small caption
const TILES = skills.flatMap((g) =>
  g.items.map((name) => ({ name, group: SHORT[g.group] ?? g.group })),
);

// Longer names get smaller type so they stay inside the circle
function nameSize(name: string) {
  if (name.length <= 5) return 22;
  if (name.length <= 9) return 17;
  if (name.length <= 13) return 14;
  return 12.5;
}

/**
 * Round badges that pop out along the cursor path while it moves over the
 * parent section, then fade away (fine pointers only). One badge per skill.
 */
export default function ImageTrail() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const host = box?.parentElement;
    if (!box || !host) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...box.children] as HTMLElement[];
    let idx = 0;
    let lx = -1e9;
    let ly = -1e9;
    let z = 1;
    const timers = new Map<HTMLElement, number>();

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - lx, y - ly) < 90) return;
      lx = x;
      ly = y;
      const el = items[idx++ % items.length];
      const rot = (Math.random() - 0.5) * 18;
      const at = `translate(${x - SIZE / 2}px, ${y - SIZE / 2}px) rotate(${rot}deg)`;
      el.style.transition = "none";
      el.style.zIndex = String(z++);
      el.style.opacity = "1";
      el.style.transform = `${at} scale(0.5)`;
      void el.offsetWidth;
      el.style.transition =
        "transform 0.7s cubic-bezier(0.3,0.72,0.12,1), opacity 0.6s ease 0.45s";
      el.style.transform = `${at} scale(1)`;
      clearTimeout(timers.get(el));
      timers.set(
        el,
        window.setTimeout(() => (el.style.opacity = "0"), 80),
      );
    };
    host.addEventListener("pointermove", onMove);
    return () => {
      host.removeEventListener("pointermove", onMove);
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {TILES.map((tile, i) => {
        const c = PALETTE[i % PALETTE.length];
        return (
          <div
            key={tile.name}
            className="trail-item flex flex-col items-center justify-center gap-1 rounded-full text-center shadow-[0_14px_30px_rgba(14,14,14,0.18)]"
            style={{
              width: SIZE,
              height: SIZE,
              padding: 14,
              background: c.bg,
              color: c.fg,
            }}
          >
            <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] opacity-65">
              {tile.group}
            </span>
            <span
              className="font-semibold leading-[1.05] tracking-[-0.03em]"
              style={{ fontSize: nameSize(tile.name) }}
            >
              {tile.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
