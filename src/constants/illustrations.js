/**
 * Glowing glass-orb illustrations shipped in /public/images/illustrations as `<name>-<tone>.svg`.
 * Maps elsewhere in /constants pair an item id with one of these names; the item's own `tone`
 * picks the colour variant. Only the name/tone pairs used by the app are generated, so adding a
 * new pairing means adding its SVG too.
 */
export const ILLUSTRATIONS_BASE_PATH = "/images/illustrations";

export const ILLUSTRATION_NAMES = [
  "badge-check",
  "candles",
  "chart",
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
  "flame",
  "gauge",
  "globe",
  "landmark",
  "layers",
  "link",
  "lock",
  "megaphone",
  "pulse",
  "rocket",
  "scale",
  "shield",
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

export const illustrationSrc = (name, tone = "blue") =>
  `${ILLUSTRATIONS_BASE_PATH}/${name}-${tone}.svg`;
