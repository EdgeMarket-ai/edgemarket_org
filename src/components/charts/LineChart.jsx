import { useId } from "react";
import {
  areaPath,
  buildPoints,
  formatCompact,
  linePath,
  resolveChartBgClass,
  resolveChartColor,
  toSvgId,
} from "./chartUtils";

const VIEW_W = 100;
const VIEW_H = 100;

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
  const ticksTopDown = [...yTicks].sort((a, b) => b - a);

  return (
    <figure className={className} aria-label={ariaLabel}>
      <div className={`flex ${plotClassName}`}>
        {yTicks.length > 0 && (
          <ul
            aria-hidden="true"
            className="-my-1.5 flex w-9 shrink-0 flex-col justify-between pr-2 text-right text-11 leading-3 text-textPlaceholder"
          >
            {ticksTopDown.map((tick) => (
              <li key={tick}>{yFormatter(tick)}</li>
            ))}
          </ul>
        )}

        <div className="relative min-w-0 flex-1">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              {showArea &&
                series.map((s) => (
                  <linearGradient key={s.id} id={`${baseId}-${s.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={resolveChartColor(s.tone)} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={resolveChartColor(s.tone)} stopOpacity="0" />
                  </linearGradient>
                ))}
            </defs>

            {ticksTopDown.map((tick, index) => {
              const y = ticksTopDown.length > 1 ? (index / (ticksTopDown.length - 1)) * VIEW_H : 0;
              return (
                <line
                  key={tick}
                  x1="0"
                  x2={VIEW_W}
                  y1={y}
                  y2={y}
                  stroke="var(--border-primary)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}

            {series.map((s) => {
              const points = buildPoints(s.data, { width: VIEW_W, height: VIEW_H, min, max });
              const color = resolveChartColor(s.tone);
              return (
                <g key={s.id}>
                  {showArea && (
                    <path d={areaPath(points, VIEW_H)} fill={`url(#${baseId}-${s.id})`} />
                  )}
                  <path
                    d={linePath(points)}
                    fill="none"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
          </svg>

          {showDots &&
            series.map((s) =>
              buildPoints(s.data, { width: VIEW_W, height: VIEW_H, min, max }).map(([x, y], index) => (
                <span
                  key={`${s.id}-${index}`}
                  aria-hidden="true"
                  className={`absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-bgSecondary ${resolveChartBgClass(s.tone)}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                />
              )),
            )}
        </div>
      </div>

      {xLabels.length > 0 && (
        <div className="mt-3 flex" aria-hidden="true">
          {yTicks.length > 0 && <span className="w-9 shrink-0" />}
          <ul className="flex min-w-0 flex-1 justify-between text-11 text-textPlaceholder">
            {xLabels.map((label) => (
              <li key={label} className="whitespace-nowrap">
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}
