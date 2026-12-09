/** Decorative woven band that scrolls sideways between sections. */
export default function Band() {
  const motif = (
    <svg width="240" height="34" viewBox="0 0 240 34" aria-hidden="true">
      <rect width="240" height="34" fill="#ff4d1f" />
      <path
        d="M0 4h240M0 30h240"
        stroke="#fffaf5"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      {[30, 90, 150, 210].map((x, i) => (
        <g key={x} transform={`translate(${x} 17)`}>
          <path d="M0-9 9 0 0 9-9 0Z" fill={i % 2 ? "#1d0902" : "#fffaf5"} />
          <circle r="2.5" fill="#ff4d1f" />
        </g>
      ))}
      {[60, 120, 180, 240].map((x) => (
        <path key={x} d={`M${x - 6} 17h12`} stroke="#fffaf5" strokeWidth="2" />
      ))}
    </svg>
  );
  return (
    <div aria-hidden="true" className="overflow-hidden pb-[79px] pt-0">
      <div className="band-track flex w-max">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i}>{motif}</span>
        ))}
      </div>
    </div>
  );
}
