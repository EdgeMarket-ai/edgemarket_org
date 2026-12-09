import { resolveChartColor } from "./chartUtils";

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 1.6;

/**
 * Donut chart drawn with stroked circles. Optional HTML content is centred in the hole.
 *
 * segments: [{ id, value, tone }] — values are relative weights (e.g. percentages).
 */
export default function DonutChart({
  segments = [],
  strokeWidth = 14,
  children,
  ariaLabel,
  className = "w-28",
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const lengths = segments.map((segment) => (segment.value / total) * CIRCUMFERENCE);

  return (
    <div className={`relative shrink-0 ${className}`} role="img" aria-label={ariaLabel}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="h-auto w-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          fill="none"
          stroke="var(--border-primary)"
          strokeWidth={strokeWidth}
        />
        {segments.map((segment, index) => {
          const offset = lengths.slice(0, index).reduce((sum, l) => sum + l, 0);
          const visible = Math.max(lengths[index] - GAP, 0);
          return (
            <circle
              key={segment.id}
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              stroke={resolveChartColor(segment.tone)}
              strokeWidth={strokeWidth}
              strokeDasharray={`${visible} ${CIRCUMFERENCE - visible}`}
              strokeDashoffset={-offset}
            />
          );
        })}
      </svg>
      {children && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {children}
        </div>
      )}
    </div>
  );
}
