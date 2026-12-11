import { useId } from "react";
import ChartFrame from "./ChartFrame";
import {
  bandPath,
  buildPoints,
  linePath,
  PLOT_H,
  PLOT_W,
  resolveChartColor,
  toSvgId,
} from "./chartUtils";

/**
 * Stacked area chart (e.g. positive / neutral / negative share over time).
 * Series stack bottom-up in the order given; values at each index are added together.
 * Each layer fades from `fillTop` at its upper edge to `fillBottom` at its lower edge.
 * showDots marks every data point on each layer's upper edge (HTML, so markers stay round).
 *
 * series: [{ id, label, tone, data: number[] }]
 */
export default function StackedAreaChart({
  series = [],
  xLabels = [],
  yTicks = [0, 25, 50, 75, 100],
  yFormatter = (tick) => `${tick}%`,
  fillTop = 0.85,
  fillBottom = 0.3,
  showDots = false,
  plotClassName = "h-48",
  ariaLabel,
  className = "",
}) {
  const baseId = toSvgId(useId());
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
      defs={layers.map((layer) => {
        const color = resolveChartColor(layer.tone);
        return (
          <linearGradient key={layer.id} id={`${baseId}-${layer.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={fillTop} />
            <stop offset="100%" stopColor={color} stopOpacity={fillBottom} />
          </linearGradient>
        );
      })}
      overlay={
        showDots &&
        layers.map((layer) => {
          const color = resolveChartColor(layer.tone);
          return layer.upper.map(([x, y], index) => (
            <span
              key={`${layer.id}-${index}`}
              aria-hidden="true"
              className="absolute h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                backgroundColor: color,
                opacity: 0.7,
                boxShadow: `0 0 10px 2px ${color}66`,
              }}
            />
          ));
        })
      }
    >
      {layers.map((layer) => (
        <g key={layer.id}>
          <path d={bandPath(layer.upper, layer.lower)} fill={`url(#${baseId}-${layer.id})`} />
          <path
            d={linePath(layer.upper)}
            fill="none"
            stroke={resolveChartColor(layer.tone)}
            strokeWidth="1.5"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ))}
    </ChartFrame>
  );
}
