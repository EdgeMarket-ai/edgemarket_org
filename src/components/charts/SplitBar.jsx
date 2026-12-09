import { resolveChartBgClass } from "./chartUtils";

const SIZE_CLASSES = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2",
};

/**
 * Two-sided bar (e.g. Yes vs No probability). `value` is the left share in percent.
 */
export default function SplitBar({
  value = 50,
  leftTone = "verify",
  rightTone = "danger",
  size = "sm",
  label,
  className = "",
}) {
  const left = Math.min(Math.max(value, 0), 100);

  return (
    <div
      role="img"
      aria-label={label}
      className={`flex w-full gap-0.5 overflow-hidden rounded-full ${SIZE_CLASSES[size] || SIZE_CLASSES.sm} ${className}`}
    >
      <span className={`h-full rounded-l-full ${resolveChartBgClass(leftTone)}`} style={{ width: `${left}%` }} />
      <span className={`h-full flex-1 rounded-r-full ${resolveChartBgClass(rightTone)}`} />
    </div>
  );
}
