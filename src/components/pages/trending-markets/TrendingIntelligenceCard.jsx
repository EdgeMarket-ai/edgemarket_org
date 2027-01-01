import { LuArrowRight, LuBrain, LuCheck } from "react-icons/lu";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import { TRENDING_INTELLIGENCE } from "@/constants/trendingMarkets";

/**
 * Market Intelligence Insights purple neon panel with 5 checkmark highlights and CTA button.
 */
export default function TrendingIntelligenceCard({ className = "" }) {
  return (
    <Card
      id="trending-intelligence"
      variant="neon"
      tone="purple"
      hover={false}
      aria-labelledby="trending-intelligence-title"
      className={`relative flex flex-col overflow-hidden p-5 ${className}`}
    >
      <h2
        id="trending-intelligence-title"
        className="flex items-center gap-3 font-fontPrimary text-base font-bold text-textPrimary sm:text-lg"
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accentPurple/20 text-accentPurple">
          <LuBrain aria-hidden="true" className="h-5 w-5" />
        </span>
        {TRENDING_INTELLIGENCE.title}
      </h2>

      <ul className="mt-4 flex-1 space-y-2.5">
        {TRENDING_INTELLIGENCE.features.map((label) => (
          <li key={label} className="flex items-center gap-2.5 text-xs text-textPrimary">
            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accentCyan/20 text-accentCyan">
              <LuCheck aria-hidden="true" className="h-3 w-3" />
            </span>
            <span>{label}</span>
          </li>
        ))}
      </ul>

      <Button href={TRENDING_INTELLIGENCE.href} size="lg" className="mt-5 w-full">
        <span>{TRENDING_INTELLIGENCE.ctaLabel}</span>
        <LuArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </Card>
  );
}
