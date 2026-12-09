import { useId } from "react";
import { areaPath, buildPoints, linePath, resolveChartColor, toSvgId } from "./chartUtils";

const VIEW_W = 100;
const VIEW_H = 32;

/**
 * Compact trend line with a soft gradient fill. Stretches to its container width.
 */
export default function Sparkline({
  data = [],
  tone = "blue",
  showArea = true,
  strokeWidth = 1.5,
  className = "h-8 w-full",
}) {
  const gradientId = toSvgId(useId(), "-spark");
  const color = resolveChartColor(tone);
  const points = buildPoints(data, { width: VIEW_W, height: VIEW_H, padY: 2 });

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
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
}
