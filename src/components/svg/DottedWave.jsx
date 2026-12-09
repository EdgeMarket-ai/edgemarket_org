/**
 * Decorative dotted wave background for banners and CTAs.
 */
export function DottedWave({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: 14 }).map((_, row) => (
        <path
          key={row}
          d={`M0 ${120 - row * 2} C 120 ${110 - row * 6}, 220 ${60 - row * 3}, 400 ${-10 + row * 4}`}
          fill="none"
          stroke="var(--accent-blue)"
          strokeOpacity={0.08 + row * 0.015}
          strokeWidth="0.8"
          strokeDasharray="1 4"
        />
      ))}
    </svg>
  );
}
