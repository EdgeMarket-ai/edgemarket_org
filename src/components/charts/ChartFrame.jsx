import { formatCompact, PLOT_H, PLOT_W } from "./chartUtils";

/**
 * Shared axis frame for cartesian charts: y-axis tick labels, horizontal grid lines and x-axis labels.
 * The plot is a stretchable 0–PLOT_W × 0–PLOT_H SVG; axis text stays HTML so it remains crisp.
 *
 * children: SVG elements drawn inside the plot (in PLOT_W × PLOT_H units).
 * overlay:  HTML positioned over the plot (e.g. round point markers).
 */
export default function ChartFrame({
  yTicks = [],
  yFormatter = formatCompact,
  xLabels = [],
  plotClassName = "h-48",
  ariaLabel,
  className = "",
  defs,
  overlay,
  children,
}) {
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
            viewBox={`0 0 ${PLOT_W} ${PLOT_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {defs && <defs>{defs}</defs>}

            {ticksTopDown.map((tick, index) => {
              const y = ticksTopDown.length > 1 ? (index / (ticksTopDown.length - 1)) * PLOT_H : 0;
              return (
                <line
                  key={tick}
                  x1="0"
                  x2={PLOT_W}
                  y1={y}
                  y2={y}
                  stroke="var(--border-primary)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}

            {children}
          </svg>

          {overlay}
        </div>
      </div>

      {xLabels.length > 0 && (
        <div className="mt-3 flex" aria-hidden="true">
          {yTicks.length > 0 && <span className="w-9 shrink-0" />}
          <ul className="flex min-w-0 flex-1 justify-between text-11 text-textPlaceholder">
            {xLabels.map((label, index) => (
              <li key={`${label}-${index}`} className="whitespace-nowrap">
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}
