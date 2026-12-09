import { useId } from "react";

/**
 * Coarse equirectangular land mask: 27 rows (80°N → 50°S, 5° each) × 64 columns (180°W → 180°E).
 * Each row lists inclusive [startCol, endCol] ranges of land.
 */
const LAND_ROWS = [
  [[15, 20], [22, 27], [33, 33], [45, 50]],
  [[12, 19], [21, 28], [44, 56]],
  [[2, 7], [9, 19], [22, 28], [35, 62]],
  [[1, 7], [8, 20], [23, 27], [28, 29], [33, 63]],
  [[3, 6], [8, 15], [18, 23], [33, 36], [37, 60], [61, 61]],
  [[9, 15], [18, 22], [31, 31], [33, 57]],
  [[9, 23], [31, 31], [32, 56], [60, 60]],
  [[10, 22], [31, 55], [57, 57]],
  [[10, 21], [30, 32], [34, 34], [36, 55], [56, 57]],
  [[10, 20], [31, 34], [37, 54], [56, 56]],
  [[11, 18], [30, 53]],
  [[12, 16], [17, 17], [29, 38], [39, 42], [44, 48], [49, 53], [54, 54]],
  [[13, 16], [17, 18], [29, 37], [39, 41], [45, 47], [49, 51], [54, 54]],
  [[15, 17], [29, 39], [40, 40], [45, 46], [49, 51], [54, 54]],
  [[17, 22], [29, 41], [46, 46], [50, 51]],
  [[18, 23], [30, 40], [50, 51], [52, 53]],
  [[18, 25], [33, 39], [49, 50], [52, 53], [54, 54], [57, 58]],
  [[18, 26], [33, 39], [51, 52], [57, 59]],
  [[19, 26], [33, 39], [56, 57]],
  [[19, 25], [34, 39], [40, 40], [54, 57]],
  [[20, 25], [34, 38], [40, 40], [52, 59]],
  [[20, 24], [34, 37], [40, 40], [52, 59]],
  [[20, 23], [34, 37], [52, 59]],
  [[20, 22], [35, 36], [53, 58]],
  [[20, 21], [62, 62]],
  [[20, 21], [57, 57], [61, 62]],
  [[20, 20]],
];

const COLS = 64;
const ROWS = LAND_ROWS.length;

const LAND_DOTS = LAND_ROWS.flatMap((ranges, row) =>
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
 * Dotted world map with glowing activity hotspots.
 *
 * hotspots: [{ id, x, y, intensity, tone }] — x / y are 0–1 fractions of the map, intensity 0–1.
 * crop: false keeps the whole map ("meet"); true fills a fixed-height box and trims the poles ("slice").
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
            <stop offset="0%" stopColor={color} stopOpacity="0.85" />
            <stop offset="30%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      <g fill="var(--accent-blue)" fillOpacity="0.32">
        {LAND_DOTS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.26" />
        ))}
      </g>

      {hotspots.map((spot) => {
        const cx = spot.x * COLS;
        const cy = spot.y * ROWS;
        const radius = 1.6 + spot.intensity * 2.6;
        const color = HOTSPOT_COLORS[spot.tone] || HOTSPOT_COLORS.orange;
        return (
          <g key={spot.id}>
            <circle cx={cx} cy={cy} r={radius} fill={`url(#${baseId}-${spot.tone})`} />
            <circle cx={cx} cy={cy} r="0.45" fill={color} />
            <circle cx={cx - 1.4} cy={cy + 0.8} r="0.3" fill={color} fillOpacity="0.8" />
            <circle cx={cx + 1.2} cy={cy - 0.9} r="0.3" fill={color} fillOpacity="0.8" />
          </g>
        );
      })}
    </svg>
  );
}
