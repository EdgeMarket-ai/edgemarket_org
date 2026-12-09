import ChartLegend from "@/components/charts/ChartLegend";
import DonutChart from "@/components/charts/DonutChart";
import DashboardPanel from "@/components/common/DashboardPanel";
import { OUTCOME_TYPES } from "@/constants/truthValidation";

const legendItems = OUTCOME_TYPES.items.map((item) => ({
  ...item,
  valueLabel: `${item.value}%`,
}));

/**
 * Donut of resolved outcomes by answer type (yes / no / other).
 */
export default function OutcomeTypesCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="outcome-types-title"
      title={OUTCOME_TYPES.title}
      className={className}
      bodyClassName="flex items-center gap-5"
    >
      <DonutChart
        segments={OUTCOME_TYPES.items}
        strokeWidth={16}
        ariaLabel={legendItems.map((i) => `${i.label}: ${i.valueLabel}`).join(", ")}
        className="w-24 sm:w-28 xl:w-24"
      />
      <ChartLegend items={legendItems} stacked valuePosition="below" className="min-w-0 flex-1" />
    </DashboardPanel>
  );
}
