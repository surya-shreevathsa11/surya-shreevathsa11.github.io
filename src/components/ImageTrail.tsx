"use client";

import { useEffect, useRef } from "react";

const TILES = [
  { t: "ESP32", bg: "#ff4d1f", fg: "#fff" },
  { t: "KiCad", bg: "#0e0e0e", fg: "#f4f2ee" },
  { t: "C++", bg: "#e98a33", fg: "#1d0902" },
  { t: "React", bg: "#fffaf5", fg: "#0e0e0e" },
  { t: "Zephyr", bg: "#1d0902", fg: "#ffb27a" },
  { t: "UART", bg: "#f6ece3", fg: "#bd5105" },
  { t: "Node", bg: "#2a2927", fg: "#fff" },
  { t: "BLE", bg: "#ffd2b8", fg: "#1d0902" },
];

/**
 * Cards that pop out along the cursor path while it moves over the parent
 * section, then fade away (fine pointers only).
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
      const rot = (Math.random() - 0.5) * 16;
      el.style.transition = "none";
      el.style.zIndex = String(z++);
      el.style.opacity = "1";
      el.style.transform = `translate(${x - 47}px, ${y - 60}px) rotate(${rot}deg) scale(0.6)`;
      void el.offsetWidth;
      el.style.transition =
        "transform 0.7s cubic-bezier(0.3,0.72,0.12,1), opacity 0.6s ease 0.45s";
      el.style.transform = `translate(${x - 47}px, ${y - 60}px) rotate(${rot}deg) scale(1)`;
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
      {TILES.map((tile) => (
        <div
          key={tile.t}
          className="trail-item flex h-[119px] w-[95px] flex-col justify-between rounded-[10px] p-2.5 shadow-[0_14px_30px_rgba(14,14,14,0.18)]"
          style={{ background: tile.bg, color: tile.fg }}
        >
          <span className="font-mono text-[9px] uppercase opacity-70">
            Stack
          </span>
          <span className="text-[18px] font-semibold tracking-[-0.04em]">
            {tile.t}
          </span>
        </div>
      ))}
    </div>
  );
}
