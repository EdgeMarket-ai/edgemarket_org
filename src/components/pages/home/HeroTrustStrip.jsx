import { HiSparkles } from "react-icons/hi2";
import { LuBox, LuLock, LuShieldCheck } from "react-icons/lu";
import { HERO_TRUST_ITEMS } from "@/constants/home";

const TONE_CLASSES = {
  blue: "text-accentBlue",
  verify: "text-badgeVerify",
  purple: "text-accentPurple",
  orange: "text-accentOrange",
};

const TRUST_ICON_MAP = {
  "ai-assisted": HiSparkles,
  "community-validated": LuShieldCheck,
  "cryptographically-verified": LuLock,
  "on-chain": LuBox,
};

/**
 * Responsive capability strip rendered beneath the hero section.
 */
export default function HeroTrustStrip() {
  return (
    <div className="relative z-10 grid grid-cols-2 gap-4 pt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 lg:pt-8">
      {HERO_TRUST_ITEMS.map((item) => {
        const IconComponent = TRUST_ICON_MAP[item.id] || HiSparkles;
        const toneClass = TONE_CLASSES[item.tone] || TONE_CLASSES.blue;

        return (
          <div key={item.id} className="flex items-center gap-2">
            <IconComponent
              className={`h-4 w-4 shrink-0 ${toneClass}`}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap text-xs font-medium text-textSecondary">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
