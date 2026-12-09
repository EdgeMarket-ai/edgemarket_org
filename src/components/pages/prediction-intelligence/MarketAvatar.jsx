import { MARKET_ICON_MAP } from "@/constants/predictionIntelligence";
import { TONES } from "@/constants/tones";

const SIZE_CLASSES = {
  sm: { box: "h-8 w-8", icon: "h-4 w-4" },
  md: { box: "h-10 w-10", icon: "h-5 w-5" },
};

/**
 * Round icon avatar for a market / topic, tinted by its tone.
 */
export default function MarketAvatar({ icon, size = "md", className = "" }) {
  const entry = MARKET_ICON_MAP[icon] || MARKET_ICON_MAP.global;
  const Icon = entry.icon;
  const tone = TONES[entry.tone] || TONES.blue;
  const sizes = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full ring-1 ${tone.ring} ${sizes.box} ${className}`}
    >
      <Icon className={sizes.icon} />
    </span>
  );
}
