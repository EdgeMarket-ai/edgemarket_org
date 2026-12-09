import ChartFrame from "./ChartFrame";
import {
  bandPath,
  buildPoints,
  linePath,
  PLOT_H,
  PLOT_W,
  resolveChartColor,
} from "./chartUtils";

/**
 * Stacked area chart (e.g. positive / neutral / negative share over time).
 * Series stack bottom-up in the order given; values at each index are added together.
 *
 * series: [{ id, label, tone, data: number[] }]
 */
export default function StackedAreaChart({
  series = [],
  xLabels = [],
  yTicks = [0, 25, 50, 75, 100],
  yFormatter = (tick) => `${tick}%`,
  fillOpacity = 0.55,
  plotClassName = "h-48",
  ariaLabel,
  className = "",
}) {
  const min = Math.min(...yTicks);
  const max = Math.max(...yTicks);
  const length = Math.max(0, ...series.map((s) => s.data.length));
  const toPoints = (values) => buildPoints(values, { width: PLOT_W, height: PLOT_H, min, max });

  const layers = series.map((s, layerIndex) => {
    const below = Array.from({ length }, (_, i) =>
      series.slice(0, layerIndex).reduce((sum, prev) => sum + (prev.data[i] ?? 0), 0),
    );
    const top = below.map((base, i) => base + (s.data[i] ?? 0));
    return { ...s, upper: toPoints(top), lower: toPoints(below) };
  });

  return (
    <ChartFrame
      yTicks={yTicks}
      yFormatter={yFormatter}
      xLabels={xLabels}
      plotClassName={plotClassName}
      ariaLabel={ariaLabel}
      className={className}
    >
      {layers.map((layer) => {
        const color = resolveChartColor(layer.tone);
        return (
          <g key={layer.id}>
            <path d={bandPath(layer.upper, layer.lower)} fill={color} fillOpacity={fillOpacity} />
            <path
              d={linePath(layer.upper)}
              fill="none"
              stroke={color}
              strokeWidth="1.5"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        );
      })}
    </ChartFrame>
  );
}
