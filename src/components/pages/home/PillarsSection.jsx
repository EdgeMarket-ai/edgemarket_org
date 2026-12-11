import ArrowLink from "@/components/common/ArrowLink";
import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { PILLARS } from "@/constants/home";

/** Pillar id → illustration name (tone comes from the pillar). */
const ILLUSTRATIONS = {
  prediction: "crystal",
  truth: "shield",
  social: "users",
};

/**
 * "Three pillars of intelligence" card grid.
 */
export default function PillarsSection() {
  return (
    <section className="px-6 pt-10 pb-6 sm:px-8 lg:px-12">
      <div className="text-center">
        <SectionEyebrow>{PILLARS.eyebrow}</SectionEyebrow>
        <h2 className="mt-3 font-fontPrimary text-2xl font-bold text-textPrimary sm:text-3xl">
          {PILLARS.title}
        </h2>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {PILLARS.items.map((pillar) => {
          return (
            <Card
              key={pillar.id}
              size="lg"
              className="flex flex-col gap-4 sm:flex-row md:flex-col xl:flex-row"
            >
              <Illustration
                name={ILLUSTRATIONS[pillar.id]}
                tone={pillar.tone}
                size={80}
                className="-m-3 h-20 w-20"
              />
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
            </Card>
          );
        })}
      </div>
    </section>
  );
}
