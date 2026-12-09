import {
  LuChartColumnIncreasing,
  LuGlobe,
  LuShieldCheck,
  LuUsers,
} from "react-icons/lu";
import { TbAi } from "react-icons/tb";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { POWER_FEATURES } from "@/constants/home";
import { TONES } from "@/constants/tones";

const ICONS = {
  decisions: LuChartColumnIncreasing,
  verify: LuShieldCheck,
  crowd: LuUsers,
  ai: TbAi,
  build: LuGlobe,
};

/**
 * Five-column value proposition row ("Intelligence that powers Web3").
 */
export default function PowerFeatures() {
  return (
    <section className="border-y border-borderPrimary px-6 py-10 sm:px-8 lg:px-12">
      <SectionEyebrow className="text-center">{POWER_FEATURES.eyebrow}</SectionEyebrow>

      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-borderPrimary">
        {POWER_FEATURES.items.map((item) => {
          const Icon = ICONS[item.id];
          const t = TONES[item.tone];
          return (
            <div key={item.id} className="flex flex-col items-center text-center lg:px-4 xl:px-5 lg:first:pl-0 lg:last:pr-0">
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-linear-to-b shadow-lg ${t.tile}`}
              >
                <Icon className="h-7 w-7" aria-hidden="true" />
              </span>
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
