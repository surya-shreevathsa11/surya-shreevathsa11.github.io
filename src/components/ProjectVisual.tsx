/*
 * Code-drawn artwork for project cards (there are no screenshots of the
 * private and hardware work). Each variant is a small mock in the site style.
 */

type Variant = "browser" | "terminal" | "board" | "video" | "chart" | "car";

const BG: Record<Variant, string> = {
  browser: "linear-gradient(150deg,#f6ece3,#e9d3bf)",
  terminal: "linear-gradient(150deg,#1b1714,#2b211a)",
  board: "linear-gradient(150deg,#123a2c,#0b241b)",
  video: "linear-gradient(150deg,#ff4d1f,#e98a33)",
  chart: "linear-gradient(150deg,#eef0ff,#dfe3f7)",
  car: "linear-gradient(150deg,#e98a33,#bd5105)",
};

export default function ProjectVisual({
  variant,
  title,
  lines = [],
}: {
  variant: Variant;
  title: string;
  lines?: string[];
}) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden"
      style={{ background: BG[variant] }}
    >
      {variant === "browser" && <Browser title={title} />}
      {variant === "terminal" && <Terminal title={title} lines={lines} />}
      {variant === "board" && <Board title={title} />}
      {variant === "video" && <Video title={title} />}
      {variant === "chart" && <Chart title={title} />}
      {variant === "car" && <Car title={title} />}
    </div>
  );
}

function Browser({ title }: { title: string }) {
  return (
    <div className="w-[78%] rotate-[-2deg] overflow-hidden rounded-[14px] bg-white shadow-[0_40px_80px_rgba(29,9,2,0.25)] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-[1.02]">
      <div className="flex items-center gap-1.5 border-b border-black/5 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-black/5" />
      </div>
      <div className="grid grid-cols-[1.2fr_1fr] gap-5 p-6">
        <div>
          <p className="text-[clamp(1.2rem,2.4vw,2.2rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink">
            Book your stay.
          </p>
          <div className="mt-4 space-y-2">
            <div className="h-2 w-full rounded bg-black/10" />
            <div className="h-2 w-4/5 rounded bg-black/10" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-black/10 p-2 text-[10px] text-muted">
              Check in
            </div>
            <div className="rounded-lg border border-black/10 p-2 text-[10px] text-muted">
              Check out
            </div>
          </div>
          <div className="mt-3 rounded-full bg-accent py-2 text-center text-[11px] font-semibold text-white">
            Reserve
          </div>
        </div>
        <div className="grid grid-rows-2 gap-2">
          <div className="rounded-lg bg-[linear-gradient(135deg,#e98a33,#ffcf9e)]" />
          <div className="rounded-lg bg-[linear-gradient(135deg,#bd5105,#e98a33)]" />
        </div>
      </div>
      <p className="px-6 pb-4 font-mono text-[10px] text-dim">{title}</p>
    </div>
  );
}

function Terminal({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="w-[80%] overflow-hidden rounded-[14px] border border-white/10 bg-[#0e0e0e] font-mono text-[12px] text-[#f4f2ee] shadow-[0_40px_80px_rgba(0,0,0,0.45)] transition-transform duration-700 group-hover:-translate-y-1">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[10px] text-white/50">
        <span>~/{title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}</span>
        <span className="flex gap-1.5">
          <i className="size-2 rounded-full bg-white/20" />
          <i className="size-2 rounded-full bg-white/20" />
          <i className="size-2 rounded-full bg-accent" />
        </span>
      </div>
      <div className="space-y-1.5 p-5 leading-relaxed">
        {lines.map((l, i) => (
          <p
            key={i}
            className={l.startsWith("$") ? "text-white" : "text-white/55"}
          >
            {l.startsWith("✓") ? (
              <>
                <span className="text-[#22c55e]">✓</span>
                {l.slice(1)}
              </>
            ) : (
              l
            )}
          </p>
        ))}
        <p className="text-white">
          ${" "}
          <span className="inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-accent" />
        </p>
      </div>
    </div>
  );
}

function Board({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 600 420"
      className="w-[82%] transition-transform duration-700 group-hover:scale-[1.03]"
    >
      <rect
        x="30"
        y="30"
        width="540"
        height="360"
        rx="22"
        fill="#0f5132"
        stroke="#e9c46a"
        strokeOpacity=".6"
        strokeWidth="2"
      />
      {[60, 540].map((x) =>
        [60, 360].map((y) => (
          <circle
            key={`${x}${y}`}
            cx={x}
            cy={y}
            r="9"
            fill="none"
            stroke="#e9c46a"
            strokeWidth="3"
          />
        )),
      )}
      <g
        stroke="#e9c46a"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity=".85"
      >
        <path d="M140 120h80l30 30h90" />
        <path d="M140 160h60l30 30h110" />
        <path d="M340 230v60l-40 40h-120" />
        <path d="M420 120v80l40 40v60" />
        <path d="M100 260h80l30-30" />
        <path d="M480 300h-60" />
      </g>
      <rect x="240" y="120" width="120" height="120" rx="8" fill="#111" />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} fill="#c9ccd1">
          <rect x={248 + i * 14} y="108" width="6" height="12" />
          <rect x={248 + i * 14} y="240" width="6" height="12" />
          <rect x="228" y={128 + i * 14} width="12" height="6" />
          <rect x="360" y={128 + i * 14} width="12" height="6" />
        </g>
      ))}
      <text
        x="300"
        y="185"
        textAnchor="middle"
        fill="#fff"
        fontFamily="monospace"
        fontSize="14"
      >
        MCU
      </text>
      <rect
        x="430"
        y="70"
        width="90"
        height="34"
        rx="4"
        fill="#e9c46a"
        opacity=".9"
      />
      <rect x="90" y="300" width="60" height="30" rx="4" fill="#ff4d1f" />
      <circle
        cx="470"
        cy="330"
        r="18"
        fill="#1d1d1d"
        stroke="#c9ccd1"
        strokeWidth="3"
      />
      <text
        x="60"
        y="410"
        fill="#e9c46a"
        fontFamily="monospace"
        fontSize="12"
        opacity=".7"
      >
        {title}
      </text>
    </svg>
  );
}

function Video({ title }: { title: string }) {
  return (
    <div className="relative w-[46%] min-w-[180px] rotate-[3deg] overflow-hidden rounded-[22px] bg-[#0e0e0e] p-3 shadow-[0_40px_80px_rgba(29,9,2,0.35)] transition-transform duration-700 group-hover:rotate-0">
      <div className="aspect-[9/16] overflow-hidden rounded-[14px] bg-[linear-gradient(160deg,#ffd2b8,#ff4d1f_55%,#1d0902)] p-4">
        <p className="font-mono text-[10px] uppercase text-white/80">{title}</p>
        <p className="mt-3 text-[clamp(1.4rem,2.8vw,2.4rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-white">
          “Make it
          <br />
          snappier.”
        </p>
      </div>
      <div className="mt-3 flex items-center gap-2 px-1">
        <span className="grid size-6 place-items-center rounded-full bg-accent text-[9px] text-white">
          ▶
        </span>
        <span className="h-1 flex-1 overflow-hidden rounded bg-white/20">
          <span className="block h-full w-2/3 bg-white" />
        </span>
        <span className="font-mono text-[9px] text-white/60">0:60</span>
      </div>
    </div>
  );
}

function Chart({ title }: { title: string }) {
  const bars = [38, 62, 48, 80, 56, 92, 70];
  return (
    <div className="w-[76%] rounded-[16px] bg-white p-6 shadow-[0_40px_80px_rgba(29,40,90,0.18)] transition-transform duration-700 group-hover:-translate-y-1">
      <p className="font-mono text-[10px] uppercase text-dim">{title}</p>
      <p className="mt-1 text-2xl font-semibold tracking-[-0.04em]">
        Competitor view
      </p>
      <div className="mt-6 flex h-40 items-end gap-3">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md"
            style={{
              height: `${h}%`,
              background: i === 5 ? "#ff4d1f" : "#c7cdf0",
            }}
          />
        ))}
      </div>
      <div className="mt-5 space-y-2">
        <div className="h-2 w-full rounded bg-black/8 bg-[#eceef7]" />
        <div className="h-2 w-3/4 rounded bg-[#eceef7]" />
      </div>
    </div>
  );
}

function Car({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 600 420"
      className="w-[86%] transition-transform duration-700 group-hover:translate-x-2"
    >
      <text
        x="40"
        y="70"
        fill="#fffaf5"
        fontFamily="monospace"
        fontSize="13"
        opacity=".8"
      >
        {title}
      </text>
      <g
        fill="none"
        stroke="#fffaf5"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M70 280h40c8-34 34-52 64-52s56 18 64 52h130c8-34 34-52 64-52s56 18 64 52h30v-50c0-20-14-30-34-34l-70-12-60-58c-12-12-26-18-44-18H220c-24 0-42 10-56 26l-46 50-34 8c-10 2-14 10-14 18z" />
        <circle cx="174" cy="288" r="40" />
        <circle cx="432" cy="288" r="40" />
        <path
          d="M200 166h80v62h-130zM300 166h46l54 62H300z"
          strokeWidth="4"
          opacity=".8"
        />
      </g>
      <circle cx="502" cy="236" r="10" fill="#ffe08a" />
      <g stroke="#ffe08a" strokeWidth="3" opacity=".7" strokeLinecap="round">
        <path d="M520 226l40-14M520 236h44M520 246l40 14" />
      </g>
      <g fontFamily="monospace" fontSize="12" fill="#1d0902">
        <rect x="40" y="340" width="150" height="34" rx="17" fill="#fffaf5" />
        <text x="58" y="362">
          DRIVE: LOCKED
        </text>
        <rect
          x="204"
          y="340"
          width="134"
          height="34"
          rx="17"
          fill="#fffaf5"
          opacity=".75"
        />
        <text x="222" y="362">
          OWNER: OK
        </text>
      </g>
    </svg>
  );
}
