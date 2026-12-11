import Illustration from "@/components/common/Illustration";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { POWER_FEATURES } from "@/constants/home";

/** Feature id → illustration name (tone comes from the feature). */
const ILLUSTRATIONS = {
  decisions: "chart",
  verify: "shield",
  crowd: "users",
  ai: "chip",
  build: "layers",
};

/**
 * Five-column value proposition row ("Intelligence that powers Web3").
 */
export default function PowerFeatures() {
  return (
    <section className="edge-glow-line edge-glow-line-top border-y border-borderPrimary px-6 py-10 sm:px-8 lg:px-12">
      <SectionEyebrow className="text-center">{POWER_FEATURES.eyebrow}</SectionEyebrow>

      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-borderPrimary">
        {POWER_FEATURES.items.map((item) => {
          return (
            <div key={item.id} className="flex flex-col items-center text-center lg:px-4 xl:px-5 lg:first:pl-0 lg:last:pr-0">
              <Illustration
                name={ILLUSTRATIONS[item.id]}
                tone={item.tone}
                size={80}
                className="-m-3 h-20 w-20"
              />
              <h3 className="mt-5 font-fontPrimary text-sm font-semibold text-textPrimary">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-textSecondary">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
