/** Soft-edged tile of eight-point stars, used as a background blob. */
export default function StarPattern({
  id,
  className = "",
  color = "#e98a33",
}: {
  id: string;
  className?: string;
  color?: string;
}) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 800 700">
      <defs>
        <pattern
          id={`${id}-p`}
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(12)"
        >
          <path
            d="M32 6 39 21 55 17 47 32 55 47 39 43 32 58 25 43 9 47 17 32 9 17 25 21Z"
            fill={color}
            opacity="0.32"
          />
          <circle cx="0" cy="0" r="3" fill={color} opacity="0.25" />
          <circle cx="64" cy="64" r="3" fill={color} opacity="0.25" />
        </pattern>
        <radialGradient id={`${id}-m`} cx="55%" cy="45%" r="55%">
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-k`}>
          <rect width="800" height="700" fill={`url(#${id}-m)`} />
        </mask>
      </defs>
      <rect
        width="800"
        height="700"
        fill={`url(#${id}-p)`}
        mask={`url(#${id}-k)`}
      />
    </svg>
  );
}
