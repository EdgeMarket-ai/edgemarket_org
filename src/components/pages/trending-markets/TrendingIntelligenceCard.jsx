import { LuArrowRight } from "react-icons/lu";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { TRENDING_INTELLIGENCE } from "@/constants/trendingMarkets";

/** Feature id → illustration name (blue tone). */
const FEATURE_ILLUSTRATIONS = {
  realtime: "pulse",
  trends: "trend-up",
  multichain: "link",
  global: "globe",
};

/**
 * Promo panel for Prediction Intelligence, listing what the trending view covers.
 */
export default function TrendingIntelligenceCard({ className = "" }) {
  return (
    <Card
      hover={false}
      aria-labelledby="trending-intelligence-title"
      className={`edge-banner-surface flex flex-col p-5 ${className}`}
    >
      <h2
        id="trending-intelligence-title"
        className="flex items-center gap-3 font-fontPrimary text-lg font-semibold text-textPrimary"
      >
        <Illustration name="crown" tone="gold" size={48} className="-my-3 -ml-1.5 h-12 w-12" />
        {TRENDING_INTELLIGENCE.title}
      </h2>
      <p className="mt-3 max-w-xs text-xs leading-relaxed text-textSecondary">
        {TRENDING_INTELLIGENCE.description}
      </p>

      <ul className="mt-5 flex-1 space-y-3.5">
        {TRENDING_INTELLIGENCE.features.map((feature) => {
          return (
            <li key={feature.id} className="flex items-center gap-3 text-xs text-textPrimary">
              <Illustration
                name={FEATURE_ILLUSTRATIONS[feature.id]}
                size={32}
                className="-m-2 h-8 w-8"
              />
              {feature.label}
            </li>
          );
        })}
      </ul>

      <Button
        href={TRENDING_INTELLIGENCE.href}
        size="lg"
        className="mt-6 w-full"
      >
        <span>{TRENDING_INTELLIGENCE.ctaLabel}</span>
        <LuArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </Card>
  );
}
