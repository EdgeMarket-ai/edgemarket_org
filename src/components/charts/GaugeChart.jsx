import { useId } from "react";
import { arcPath, resolveChartColor, toSvgId } from "./chartUtils";

const CX = 60;
const CY = 60;
const RADIUS = 50;
const START_ANGLE = 150;
const SWEEP = 240;
const GAP = 2;

/**
 * Open-bottom arc gauge split into proportional segments, with HTML content centred inside.
 *
 * segments: [{ id, value, tone }] — values are relative weights (e.g. percentages).
 */
export default function GaugeChart({
  segments = [],
  strokeWidth = 9,
  children,
  ariaLabel,
  className = "w-40",
}) {
  const baseId = toSvgId(useId());
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;

  const sweeps = segments.map((segment) => (segment.value / total) * SWEEP);
  const arcs = segments.map((segment, index) => {
    const offset = START_ANGLE + sweeps.slice(0, index).reduce((sum, s) => sum + s, 0);
    const start = offset + (index === 0 ? 0 : GAP / 2);
    const end = offset + sweeps[index] - (index === segments.length - 1 ? 0 : GAP / 2);
    return { ...segment, d: arcPath(CX, CY, RADIUS, start, end) };
  });

  return (
    <div className={`relative ${className}`} role="img" aria-label={ariaLabel}>
      <svg viewBox="0 0 120 100" aria-hidden="true" className="h-auto w-full overflow-visible">
        <defs>
          {arcs.map((arc) => (
            <linearGradient key={arc.id} id={`${baseId}-${arc.id}`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor={resolveChartColor(arc.tone)} stopOpacity="0.55" />
              <stop offset="100%" stopColor={resolveChartColor(arc.tone)} />
            </linearGradient>
          ))}
        </defs>
        <path
          d={arcPath(CX, CY, RADIUS, START_ANGLE, START_ANGLE + SWEEP)}
          fill="none"
          stroke="var(--border-primary)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {arcs.map((arc, index) => (
          <path
            key={arc.id}
            d={arc.d}
            fill="none"
            stroke={`url(#${baseId}-${arc.id})`}
            strokeWidth={strokeWidth}
            strokeLinecap={index === 0 || index === arcs.length - 1 ? "round" : "butt"}
          />
        ))}
      </svg>
      {children && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2 text-center">
          {children}
        </div>
      )}
    </div>
  );
}
