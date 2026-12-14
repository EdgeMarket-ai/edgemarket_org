/**
 * Glowing glass-orb illustrations shipped in /public/images/illustrations as `<name>-<tone>.svg`.
 * Maps elsewhere in /constants pair an item id with one of these names; the item's own `tone`
 * picks the colour variant. Only the name/tone pairs used by the app are generated, so adding a
 * new pairing means adding its SVG too.
 * A few pairs also ship as an icon-only "glyph" variant (no orb): `<name>-<tone>-glyph.svg`.
 */
export const ILLUSTRATIONS_BASE_PATH = "/images/illustrations";

export const ILLUSTRATION_NAMES = [
  "badge-check",
  "candles",
  "chart",
  "chart-solid",
  "chat",
  "chat-dots",
  "chip",
  "clock",
  "coins",
  "crown",
  "crystal",
  "cube",
  "database",
  "diamond",
  "eye",
  "file-check",
  "file-search",
  "file-text",
  "flame",
  "gauge",
  "globe",
  "history",
  "info",
  "landmark",
  "layers",
  "link",
  "lock",
  "megaphone",
  "network",
  "pulse",
  "rocket",
  "scale",
  "shield",
  "settings",
  "sparkles",
  "target",
  "thumb-down",
  "thumb-up",
  "trend-up",
  "user",
  "user-check",
  "users",
  "zap",
];

export const illustrationSrc = (name, tone = "blue", glyph = false) =>
  `${ILLUSTRATIONS_BASE_PATH}/${name}-${tone}${glyph ? "-glyph" : ""}.svg`;
