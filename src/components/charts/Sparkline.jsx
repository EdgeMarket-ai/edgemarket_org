import { useId } from "react";
import { areaPath, buildPoints, linePath, resolveChartColor, toSvgId } from "./chartUtils";

const VIEW_W = 100;
const VIEW_H = 32;

/**
 * Compact trend line with a soft gradient fill. Stretches to its container width.
 * glow adds a soft light bleed around the line (for dark tiles).
 * showDots marks every data point with a glowing dot. Dots are HTML (the SVG stretches non-uniformly,
 * which would squash circles), so with dots `className` sizes a wrapper element instead of the SVG.
 * showPeakDots marks only the peaks (local maximums) with glowing dots.
 * endRing marks the latest point with a larger glowing ring.
 * areaOpacity sets how strong the fill is right under the line.
 */
export default function Sparkline({
  data = [],
  tone = "blue",
  showArea = true,
  areaOpacity = 0.35,
  strokeWidth = 1.5,
  glow = false,
  showDots = false,
  showPeakDots = false,
  endRing = false,
  className = "h-8 w-full",
}) {
  const gradientId = toSvgId(useId(), "-spark");
  const color = resolveChartColor(tone);
  const points = buildPoints(data, { width: VIEW_W, height: VIEW_H, padY: 2 });

  // Find peak indices (local maximums)
  const peakIndices = data.map((val, idx) => {
    const prev = data[idx - 1];
    const next = data[idx + 1];
    // A point is a peak if it's greater than or equal to its neighbors
    const isPeak = (prev === undefined || val >= prev) && (next === undefined || val >= next);
    return isPeak ? idx : -1;
  }).filter(idx => idx !== -1);

  const svg = (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={(showDots || showPeakDots || endRing) ? "h-full w-full overflow-visible" : className}
      style={glow ? { filter: `drop-shadow(0 0 3px ${color})` } : undefined}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={areaOpacity} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {showArea && <path d={areaPath(points, VIEW_H)} fill={`url(#${gradientId})`} />}
      <path
        d={linePath(points)}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );

  if (!showDots && !showPeakDots && !endRing) return svg;

  // The outer element only carries the caller's sizing / positioning (it may itself be `absolute`);
  // the inner `relative` box is the containing block for the dots.
  const indicesToShow = showPeakDots ? peakIndices : showDots ? points.map((_, i) => i) : [];
  const last = points[points.length - 1];

  return (
    <div aria-hidden="true" className={className}>
      <div className="relative h-full w-full">
        {svg}
        {indicesToShow.map((index) => {
          const [x, y] = points[index];
          return (
            <span
              key={index}
              className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: `${x}%`,
                top: `${(y / VIEW_H) * 100}%`,
                backgroundColor: color,
                opacity: 0.8,
                boxShadow: `0 0 10px 2px color-mix(in srgb, ${color} 60%, transparent)`,
              }}
            />
          );
        })}
        {endRing && last && (
          <span
            className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-bgSecondary"
            style={{
              left: `${last[0]}%`,
              top: `${(last[1] / VIEW_H) * 100}%`,
              borderColor: color,
              boxShadow: `0 0 12px 3px color-mix(in srgb, ${color} 60%, transparent)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
