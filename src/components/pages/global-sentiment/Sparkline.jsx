const POINTS = [8, 11, 9, 14, 12, 16, 13, 15, 12, 18, 15, 17, 14, 19, 17, 22, 19, 24, 22, 27];

/** Decorative trend line with a soft fill. */
export default function Sparkline({ color, id, className = "" }) {
  const line = POINTS.map((v, i) => `${i ? "L" : "M"}${(i * 100) / (POINTS.length - 1)} ${30 - v}`).join("");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" className={`w-full ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.4" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line}V30H0Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
