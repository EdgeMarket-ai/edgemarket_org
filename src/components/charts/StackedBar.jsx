import { resolveChartBgClass } from "./chartUtils";

const SIZE_CLASSES = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2",
  lg: "h-2.5",
};

/**
 * Horizontal bar split into proportional segments (e.g. bullish / neutral / bearish share).
 *
 * segments: [{ id, value, tone }] — values are relative weights (e.g. percentages).
 */
export default function StackedBar({ segments = [], size = "md", label, className = "" }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;

  return (
    <div
      role="img"
      aria-label={label}
      className={`flex w-full gap-0.5 overflow-hidden rounded-full ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
    >
      {segments.map((segment) => (
        <span
          key={segment.id}
          className={`h-full first:rounded-l-full last:rounded-r-full ${resolveChartBgClass(segment.tone)}`}
          style={{ width: `${(segment.value / total) * 100}%` }}
        />
      ))}
    </div>
  );
}
