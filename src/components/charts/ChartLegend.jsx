import { resolveChartBgClass } from "./chartUtils";

const MARKER_CLASSES = {
  dot: "h-2 w-2 rounded-full",
  line: "h-0.5 w-4 rounded-full",
};

/**
 * Legend for charts. `marker` is "dot" or "line"; items may carry an optional `valueLabel`.
 *
 * items: [{ id, label, tone, valueLabel? }]
 */
export default function ChartLegend({
  items = [],
  marker = "dot",
  stacked = false,
  className = "",
}) {
  const markerClass = MARKER_CLASSES[marker] || MARKER_CLASSES.dot;

  return (
    <ul
      className={`${
        stacked ? "flex flex-col gap-2.5" : "flex flex-wrap items-center gap-x-5 gap-y-2"
      } text-xs text-textSecondary ${className}`}
    >
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`shrink-0 ${markerClass} ${resolveChartBgClass(item.tone)}`}
          />
          {item.valueLabel && (
            <span className="font-semibold tabular-nums text-textPrimary">{item.valueLabel}</span>
          )}
          <span className={item.valueLabel ? "text-textPrimary" : ""}>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
