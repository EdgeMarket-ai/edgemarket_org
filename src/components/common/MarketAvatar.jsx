import { MARKET_ICON_MAP } from "@/constants/markets";
import { TONES } from "@/constants/tones";

const SIZE_CLASSES = {
  xs: { box: "h-6 w-6", icon: "h-3 w-3" },
  sm: { box: "h-8 w-8", icon: "h-4 w-4" },
  md: { box: "h-10 w-10", icon: "h-5 w-5" },
  lg: { box: "h-11 w-11", icon: "h-6 w-6" },
};

/**
 * Round icon avatar for a market / topic.
 * variant "tinted" (default): soft tone-coloured ring; "solid": filled brand-like circle.
 * tone overrides the tinted colour of the icon.
 */
export default function MarketAvatar({ icon, size = "md", variant = "tinted", tone, className = "" }) {
  const entry = MARKET_ICON_MAP[icon] || MARKET_ICON_MAP.global;
  const solid = variant === "solid";
  const Icon = solid && entry.solidIcon ? entry.solidIcon : entry.icon;
  const sizes = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const look = solid ? entry.solid : `ring-1 ${(TONES[tone || entry.tone] || TONES.blue).ring}`;

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full ${look} ${sizes.box} ${className}`}
    >
      <Icon className={sizes.icon} />
    </span>
  );
}
