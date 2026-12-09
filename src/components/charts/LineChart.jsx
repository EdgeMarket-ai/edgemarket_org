import { useId } from "react";
import ChartFrame from "./ChartFrame";
import {
  areaPath,
  buildPoints,
  formatCompact,
  linePath,
  PLOT_H,
  PLOT_W,
  resolveChartBgClass,
  resolveChartColor,
  toSvgId,
} from "./chartUtils";

/**
 * Multi-series line chart with horizontal grid lines, y-axis ticks and x-axis labels.
 * Axis text is rendered as HTML so it stays crisp while the plot stretches to fit.
 *
 * series: [{ id, label, tone, data: number[] }]
 * showDots draws a marker on every point (HTML, so markers stay round while the plot stretches).
 */
export default function LineChart({
  series = [],
  xLabels = [],
  yTicks = [],
  yFormatter = formatCompact,
  showArea = false,
  showDots = false,
  plotClassName = "h-48",
  strokeWidth = 2,
  ariaLabel,
  className = "",
}) {
  const baseId = toSvgId(useId());
  const min = yTicks.length ? Math.min(...yTicks) : undefined;
  const max = yTicks.length ? Math.max(...yTicks) : undefined;
  const plotted = series.map((s) => ({
    ...s,
    points: buildPoints(s.data, { width: PLOT_W, height: PLOT_H, min, max }),
  }));

  return (
    <ChartFrame
      yTicks={yTicks}
      yFormatter={yFormatter}
      xLabels={xLabels}
      plotClassName={plotClassName}
      ariaLabel={ariaLabel}
      className={className}
      defs={
        showArea &&
        series.map((s) => (
          <linearGradient key={s.id} id={`${baseId}-${s.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={resolveChartColor(s.tone)} stopOpacity="0.28" />
            <stop offset="100%" stopColor={resolveChartColor(s.tone)} stopOpacity="0" />
          </linearGradient>
        ))
      }
      overlay={
        showDots &&
        plotted.map((s) =>
          s.points.map(([x, y], index) => (
            <span
              key={`${s.id}-${index}`}
              aria-hidden="true"
              className={`absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-bgSecondary ${resolveChartBgClass(s.tone)}`}
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          )),
        )
      }
    >
      {plotted.map((s) => (
        <g key={s.id}>
          {showArea && <path d={areaPath(s.points, PLOT_H)} fill={`url(#${baseId}-${s.id})`} />}
          <path
            d={linePath(s.points)}
            fill="none"
            stroke={resolveChartColor(s.tone)}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ))}
    </ChartFrame>
  );
}
