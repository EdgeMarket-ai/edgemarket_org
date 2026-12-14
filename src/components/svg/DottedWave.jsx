/**
 * Decorative dotted wave background for banners and CTAs. `color` is any CSS colour (default accent blue).
 */
export function DottedWave({ className = "", color = "var(--accent-blue)" }) {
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
          stroke={color}
          strokeOpacity={0.08 + row * 0.015}
          strokeWidth="0.8"
          strokeDasharray="1 4"
        />
      ))}
    </svg>
  );
}
