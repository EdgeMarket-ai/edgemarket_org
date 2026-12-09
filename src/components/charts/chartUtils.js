/**
 * Shared chart helpers: tone → colour resolution and SVG path builders.
 * Colours resolve to CSS custom properties so every chart follows the active theme.
 */
export const CHART_COLORS = {
  blue: "var(--accent-blue)",
  cyan: "var(--accent-cyan)",
  indigo: "var(--accent-indigo)",
  purple: "var(--accent-purple)",
  orange: "var(--accent-orange)",
  gold: "var(--accent-gold)",
  verify: "var(--badge-verify)",
  danger: "var(--danger)",
  muted: "var(--text-placeholder)",
  neutral: "var(--text-secondary)",
  track: "var(--border-primary)",
};

/** Plot coordinate space shared by cartesian charts (the SVG stretches to its box). */
export const PLOT_W = 100;
export const PLOT_H = 100;

/** Static Tailwind background classes per tone (full literals so Tailwind can detect them). */
export const CHART_BG_CLASSES = {
  blue: "bg-accentBlue",
  cyan: "bg-accentCyan",
  indigo: "bg-accentIndigo",
  purple: "bg-accentPurple",
  orange: "bg-accentOrange",
  gold: "bg-accentGold",
  verify: "bg-badgeVerify",
  danger: "bg-danger",
  muted: "bg-textPlaceholder",
};

export function resolveChartColor(tone) {
  return CHART_COLORS[tone] || tone;
}

export function resolveChartBgClass(tone) {
  return CHART_BG_CLASSES[tone] || CHART_BG_CLASSES.blue;
}

/** Turns a React `useId` value into a string that is safe inside `url(#...)`. */
export function toSvgId(reactId, suffix = "") {
  return `${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}${suffix}`;
}

/**
 * Maps a list of values onto a width × height box (y grows downward).
 * `min` / `max` default to the data range when not given.
 */
export function buildPoints(values, { width = 100, height = 100, min, max, padY = 0 } = {}) {
  if (!values.length) return [];
  const lo = min ?? Math.min(...values);
  const hi = max ?? Math.max(...values);
  const span = hi - lo || 1;
  const stepX = values.length > 1 ? width / (values.length - 1) : 0;
  const usable = height - padY * 2;

  return values.map((value, index) => [
    index * stepX,
    padY + usable - ((value - lo) / span) * usable,
  ]);
}

export function linePath(points) {
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(" ");
}

export function areaPath(points, baseline) {
  if (!points.length) return "";
  const first = points[0];
  const last = points[points.length - 1];
  return `${linePath(points)} L${last[0].toFixed(2)} ${baseline} L${first[0].toFixed(2)} ${baseline} Z`;
}

/** Point on a circle, angle in degrees measured clockwise from 3 o'clock. */
export function polarPoint(cx, cy, radius, angle) {
  const rad = (angle * Math.PI) / 180;
  return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)];
}

export function arcPath(cx, cy, radius, startAngle, endAngle) {
  const [sx, sy] = polarPoint(cx, cy, radius, startAngle);
  const [ex, ey] = polarPoint(cx, cy, radius, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M${sx.toFixed(3)} ${sy.toFixed(3)} A${radius} ${radius} 0 ${largeArc} 1 ${ex.toFixed(3)} ${ey.toFixed(3)}`;
}

/** 1000 → "1K", 2500 → "2.5K", 1200000 → "1.2M". */
export function formatCompact(value) {
  if (Math.abs(value) >= 1_000_000) return `${+(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `${+(value / 1_000).toFixed(1)}K`;
  return `${value}`;
}

/**
 * Closed band between an upper and a lower line (both [x, y] lists of equal length),
 * used for stacked areas.
 */
export function bandPath(upper, lower) {
  if (!upper.length) return "";
  const back = [...lower].reverse();
  return `${linePath(upper)} ${back
    .map(([x, y]) => `L${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(" ")} Z`;
}
