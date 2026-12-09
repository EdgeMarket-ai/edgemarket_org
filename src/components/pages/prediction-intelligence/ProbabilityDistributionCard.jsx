import ChartLegend from "@/components/charts/ChartLegend";
import DonutChart from "@/components/charts/DonutChart";
import DashboardPanel from "@/components/common/DashboardPanel";
import { PROBABILITY_DISTRIBUTION } from "@/constants/predictionIntelligence";

const legendItems = PROBABILITY_DISTRIBUTION.items.map((item) => ({
  ...item,
  valueLabel: `${item.value}%`,
}));

/**
 * Donut of active markets bucketed by their current Yes probability.
 */
export default function ProbabilityDistributionCard({ className = "" }) {
  return (
    <DashboardPanel
      id="probability-distribution"
      titleId="probability-distribution-title"
      title={PROBABILITY_DISTRIBUTION.title}
      info={PROBABILITY_DISTRIBUTION.infoLabel}
      className={className}
      bodyClassName="flex items-center gap-5 xl:gap-4"
    >
      <DonutChart
        segments={PROBABILITY_DISTRIBUTION.items}
        strokeWidth={16}
        ariaLabel={legendItems.map((i) => `${i.label}: ${i.valueLabel}`).join(", ")}
        className="w-24 sm:w-28 xl:w-20"
      />
      <div className="min-w-0 flex-1">
        <p className="text-11 text-textSecondary">{PROBABILITY_DISTRIBUTION.legendTitle}</p>
        <ChartLegend items={legendItems} stacked valuePosition="end" className="mt-3" />
      </div>
    </DashboardPanel>
  );
}
