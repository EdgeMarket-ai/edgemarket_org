import Illustration from "@/components/common/Illustration";
import { HERO_TRUST_ILLUSTRATIONS, HERO_TRUST_ITEMS } from "@/constants/home";

/**
 * Responsive capability strip rendered beneath the hero section.
 */
export default function HeroTrustStrip({ className = "" }) {
  return (
    <div className={`relative z-10 ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:justify-around">
        {HERO_TRUST_ITEMS.map((item) => (
          <div key={item.id} className="flex items-center gap-2.5 shrink-0">
            <Illustration
              name={HERO_TRUST_ILLUSTRATIONS[item.id]}
              tone={item.tone}
              size={28}
              className="-my-1.5 -ml-1 h-7 w-7"
            />
            <span className="whitespace-nowrap text-xs font-medium text-textSecondary">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
