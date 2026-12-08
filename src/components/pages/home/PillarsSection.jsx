import { LuShieldCheck, LuUsers } from "react-icons/lu";
import { RiBrainLine } from "react-icons/ri";
import ArrowLink from "@/components/common/ArrowLink";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { PILLARS } from "@/constants/home";
import { TONES } from "@/constants/tones";

const ICONS = {
  prediction: RiBrainLine,
  truth: LuShieldCheck,
  social: LuUsers,
};

/**
 * "Three pillars of intelligence" card grid.
 */
export default function PillarsSection() {
  return (
    <section className="px-6 pt-10 pb-6 sm:px-8 lg:px-12">
      <div className="text-center">
        <SectionEyebrow>{PILLARS.eyebrow}</SectionEyebrow>
        <h2 className="mt-3 font-fontPrimary text-2xl font-semibold text-textPrimary sm:text-3xl">
          {PILLARS.title}
        </h2>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {PILLARS.items.map((pillar) => {
          const Icon = ICONS[pillar.id];
          const t = TONES[pillar.tone];
          return (
            <article
              key={pillar.id}
              className="flex flex-col gap-4 rounded-xl sm:flex-row md:flex-col xl:flex-row border border-borderPrimary bg-bgSecondary/70 p-5 transition-colors hover:border-borderInput"
            >
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ring-1 ${t.ring}`}
              >
                <Icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-col">
                <h3 className="font-fontPrimary text-base font-semibold text-textPrimary">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-textSecondary">
                  {pillar.description}
                </p>
                <ArrowLink href={pillar.href} tone={pillar.tone} className="mt-4">
                  {pillar.ctaLabel}
                </ArrowLink>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
