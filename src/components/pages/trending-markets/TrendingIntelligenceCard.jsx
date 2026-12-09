import { LuActivity, LuArrowRight, LuCrown, LuGlobe, LuLink2, LuTrendingUp } from "react-icons/lu";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import { TRENDING_INTELLIGENCE } from "@/constants/trendingMarkets";

const FEATURE_ICONS = {
  realtime: LuActivity,
  trends: LuTrendingUp,
  multichain: LuLink2,
  global: LuGlobe,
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
        <LuCrown className="h-6 w-6 shrink-0 text-accentGold" aria-hidden="true" />
        {TRENDING_INTELLIGENCE.title}
      </h2>
      <p className="mt-3 max-w-xs text-xs leading-relaxed text-textSecondary">
        {TRENDING_INTELLIGENCE.description}
      </p>

      <ul className="mt-5 flex-1 space-y-3.5">
        {TRENDING_INTELLIGENCE.features.map((feature) => {
          const Icon = FEATURE_ICONS[feature.id];
          return (
            <li key={feature.id} className="flex items-center gap-3 text-xs text-textPrimary">
              <Icon className="h-4 w-4 shrink-0 text-accentBlue" aria-hidden="true" />
              {feature.label}
            </li>
          );
        })}
      </ul>

      <Button
        href={TRENDING_INTELLIGENCE.href}
        size="lg"
        className="mt-6 w-full shadow-lg shadow-actionPrimary/30"
      >
        <span>{TRENDING_INTELLIGENCE.ctaLabel}</span>
        <LuArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </Card>
  );
}
