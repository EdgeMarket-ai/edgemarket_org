import { LuArrowRight } from "react-icons/lu";
import Button from "@/components/common/Button";
import { PARTNER_CTA } from "@/constants/home";

/**
 * Closing call-to-action banner with a decorative dotted wave.
 */
export default function PartnerCta() {
  return (
    <section className="px-6 pt-4 pb-2 sm:px-8 lg:px-12">
      <div className="edge-banner-surface relative overflow-hidden rounded-xl px-6 py-6">
        <svg
          viewBox="0 0 400 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-2/3 opacity-90"
        >
          {Array.from({ length: 14 }).map((_, row) => (
            <path
              key={row}
              d={`M0 ${120 - row * 2} C 120 ${110 - row * 6}, 220 ${60 - row * 3}, 400 ${-10 + row * 4}`}
              fill="none"
              stroke="var(--accent-blue)"
              strokeOpacity={0.08 + row * 0.015}
              strokeWidth="0.8"
              strokeDasharray="1 4"
            />
          ))}
        </svg>

        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-fontPrimary text-xl font-semibold text-textPrimary">
              {PARTNER_CTA.title}
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-textSecondary">
              {PARTNER_CTA.description}
            </p>
          </div>
          <Button
            href={PARTNER_CTA.href}
            size="lg"
            className="h-11 shrink-0 px-6 text-sm font-semibold shadow-lg shadow-actionPrimary/30"
          >
            <span>{PARTNER_CTA.ctaLabel}</span>
            <LuArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
