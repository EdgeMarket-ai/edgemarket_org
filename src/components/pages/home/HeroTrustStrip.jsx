import { HERO_TRUST_ITEMS, HERO_TRUST_TONE_CLASSES, HERO_TRUST_ICON_MAP } from "@/constants/home";

/**
 * Responsive capability strip rendered beneath the hero section.
 */
export default function HeroTrustStrip() {
  return (
    <div className="relative z-10 pt-6 lg:pt-8">
      <div className="flex gap-x-6 overflow-x-auto edge-scrollbar-hidden">
        {HERO_TRUST_ITEMS.map((item) => {
          const IconComponent = HERO_TRUST_ICON_MAP[item.id];
          const toneClass = HERO_TRUST_TONE_CLASSES[item.tone] || HERO_TRUST_TONE_CLASSES.blue;

          return (
            <div key={item.id} className="flex items-center gap-2 shrink-0">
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
    </div>
  );
}
