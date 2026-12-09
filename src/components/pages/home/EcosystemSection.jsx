import ArrowLink from "@/components/common/ArrowLink";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { ECOSYSTEM } from "@/constants/home";
import { TONES } from "@/constants/tones";
import { GatePredictMark } from "@/components/svg/GatePredictMark";
import { SignalMark } from "@/components/svg/SignalMark";

const MARKS = {
  gatepredict: GatePredictMark,
  signal: SignalMark,
};

/**
 * "Intelligence in action" ecosystem intro with product cards.
 */
export default function EcosystemSection() {
  return (
    <section className="px-6 py-6 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-11">
        <div className="flex flex-col justify-center md:col-span-2 xl:col-span-3 xl:pr-4">
          <SectionEyebrow>{ECOSYSTEM.eyebrow}</SectionEyebrow>
          <h2 className="mt-3 font-fontPrimary text-2xl font-semibold text-textPrimary">
            {ECOSYSTEM.title}
          </h2>
          <p className="mt-3 text-13 leading-relaxed text-textSecondary">
            {ECOSYSTEM.description}
          </p>
          <ArrowLink href={ECOSYSTEM.href} className="mt-4">
            {ECOSYSTEM.ctaLabel}
          </ArrowLink>
        </div>

        {ECOSYSTEM.products.map((product) => {
          const Mark = MARKS[product.id];
          const t = TONES[product.tone];
          return (
            <article
              key={product.id}
              className="flex items-center gap-4 rounded-xl border border-borderPrimary bg-bgSecondary/70 p-4 transition-colors hover:border-borderInput xl:col-span-4"
            >
              <Mark className="h-24 w-24 shrink-0 xl:h-28 xl:w-28" />
              <div className="flex min-w-0 flex-col">
                <h3 className="font-fontPrimary text-base font-semibold text-textPrimary">
                  {product.title}
                </h3>
                <span
                  className={`mt-2 self-start whitespace-nowrap rounded-md border px-2 py-1 text-11 font-semibold uppercase tracking-wider leading-none ${t.badge}`}
                >
                  {product.tag}
                </span>
                <p className="mt-3 text-xs leading-relaxed text-textSecondary">
                  {product.description}
                </p>
                <ArrowLink href={product.href} tone={product.tone} className="mt-3 whitespace-nowrap">
                  {product.ctaLabel}
                </ArrowLink>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
