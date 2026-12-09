import { resolveChartBgClass } from "./chartUtils";

const MARKER_CLASSES = {
  dot: "h-2 w-2 rounded-full",
  line: "h-0.5 w-4 rounded-full",
  bar: "h-1.5 w-3.5 rounded-full",
};

/**
 * Legend for charts. `marker` is "dot", "line" or "bar" (a short pill, spaced more widely);
 * items may carry an optional `valueLabel`. itemClassName styles each entry's text.
 * valuePosition: "start" shows the value before the label, "end" pushes it to the right edge,
 * "below" puts it on its own line under the label.
 *
 * items: [{ id, label, tone, valueLabel? }]
 */
export default function ChartLegend({
  items = [],
  marker = "dot",
  stacked = false,
  valuePosition = "start",
  itemClassName = "",
  className = "",
}) {
  const markerClass = MARKER_CLASSES[marker] || MARKER_CLASSES.dot;
  const inlineGap = marker === "bar" ? "gap-x-8" : "gap-x-5";

  return (
    <ul
      className={`${
        stacked ? "flex flex-col gap-2.5" : `flex flex-wrap items-center ${inlineGap} gap-y-2`
      } text-xs text-textSecondary ${className}`}
    >
      {items.map((item) => {
        const markerDot = (
          <span
            aria-hidden="true"
            className={`shrink-0 ${markerClass} ${resolveChartBgClass(item.tone)}`}
          />
        );

        if (item.valueLabel && valuePosition === "below") {
          return (
            <li key={item.id} className={`flex items-start gap-2 ${itemClassName}`}>
              <span className="mt-1 flex">{markerDot}</span>
              <span className="min-w-0">
                <span className="block">{item.label}</span>
                <span className="block tabular-nums text-textPrimary">{item.valueLabel}</span>
              </span>
            </li>
          );
        }

        const valueAtEnd = valuePosition === "end";
        return (
          <li key={item.id} className={`flex items-center gap-2 ${itemClassName}`}>
            {markerDot}
            {item.valueLabel && !valueAtEnd && (
              <span className="font-semibold tabular-nums text-textPrimary">{item.valueLabel}</span>
            )}
            <span
              className={`${item.valueLabel && !valueAtEnd ? "text-textPrimary" : ""} ${
                valueAtEnd ? "whitespace-nowrap" : ""
              }`}
            >
              {item.label}
            </span>
            {item.valueLabel && valueAtEnd && (
              <span className="ml-auto pl-3 tabular-nums text-textPrimary">{item.valueLabel}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
