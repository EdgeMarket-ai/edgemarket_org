import { resolveChartBgClass } from "./chartUtils";

const SIZE_CLASSES = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2",
};

/**
 * Horizontal bar showing a value against a max (defaults to percent).
 */
export default function ProgressBar({
  value = 0,
  max = 100,
  tone = "blue",
  size = "sm",
  label,
  className = "",
}) {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
      className={`w-full overflow-hidden rounded-full bg-bgSurface ${SIZE_CLASSES[size] || SIZE_CLASSES.sm} ${className}`}
    >
      <div
        className={`h-full rounded-full ${resolveChartBgClass(tone)}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
