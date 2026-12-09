import { useId } from "react";
import { projectLonLat, WORLD_MAP } from "@/constants/worldMap";

const { cols: COLS, rows: ROWS, landRows } = WORLD_MAP;

const LAND_DOTS = landRows.flatMap((ranges, row) =>
  ranges.flatMap(([start, end]) =>
    Array.from({ length: end - start + 1 }, (_, i) => [start + i + 0.5, row + 0.5]),
  ),
);

const HOTSPOT_COLORS = {
  orange: "var(--accent-orange)",
  gold: "var(--accent-gold)",
  blue: "var(--accent-blue)",
  cyan: "var(--accent-cyan)",
  purple: "var(--accent-purple)",
};

/**
 * Dotted world map with glowing activity flares.
 *
 * hotspots: [{ id, lon, lat, intensity, tone }] — lon / lat in degrees, intensity 0–1.
 * crop: false keeps the whole map ("meet"); true fills its box and trims the top and bottom ("slice"),
 * so a height cap on wide cards crops the poles instead of stretching the dots.
 */
export function WorldDotMap({ hotspots = [], crop = false, className = "" }) {
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <svg
      viewBox={`0 0 ${COLS} ${ROWS}`}
      preserveAspectRatio={crop ? "xMidYMid slice" : "xMidYMid meet"}
      aria-hidden="true"
      className={className}
    >
      <defs>
        {Object.entries(HOTSPOT_COLORS).map(([tone, color]) => (
          <radialGradient key={tone} id={`${baseId}-${tone}`}>
            <stop offset="0%" stopColor={color} stopOpacity="0.9" />
            <stop offset="30%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      <g fill="var(--accent-cyan)" fillOpacity="0.55">
        {LAND_DOTS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.21" />
        ))}
      </g>

      {hotspots.map((spot) => {
        const { x, y } = projectLonLat(spot.lon, spot.lat);
        const radius = 2.2 + spot.intensity * 3.6;
        const spike = 1.1 + spot.intensity * 1.6;
        const color = HOTSPOT_COLORS[spot.tone] || HOTSPOT_COLORS.orange;
        return (
          <g key={spot.id}>
            <circle cx={x} cy={y} r={radius} fill={`url(#${baseId}-${spot.tone})`} />
            <g stroke={color} strokeOpacity="0.8" strokeWidth="0.12" strokeLinecap="round">
              <line x1={x - spike} x2={x + spike} y1={y} y2={y} />
              <line x1={x} x2={x} y1={y - spike} y2={y + spike} />
            </g>
            <circle cx={x} cy={y} r="0.5" fill={color} />
            <circle cx={x} cy={y} r="0.2" fill="#fff" fillOpacity="0.9" />
            <circle cx={x - 1.4} cy={y + 0.8} r="0.28" fill={color} fillOpacity="0.8" />
            <circle cx={x + 1.2} cy={y - 0.9} r="0.28" fill={color} fillOpacity="0.8" />
          </g>
        );
      })}
    </svg>
  );
}
