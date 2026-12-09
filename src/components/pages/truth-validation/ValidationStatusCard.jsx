import ChartLegend from "@/components/charts/ChartLegend";
import DonutChart from "@/components/charts/DonutChart";
import DashboardPanel from "@/components/common/DashboardPanel";
import { VALIDATION_STATUS_OVERVIEW } from "@/constants/truthValidation";

const legendItems = VALIDATION_STATUS_OVERVIEW.items.map((item) => ({
  ...item,
  valueLabel: `${item.count} (${item.value}%)`,
}));

/**
 * Donut of all outcomes by validation status (validated / in review / disputed / rejected).
 */
export default function ValidationStatusCard({ className = "" }) {
  return (
    <DashboardPanel
      id="validation-status"
      titleId="validation-status-title"
      title={VALIDATION_STATUS_OVERVIEW.title}
      className={className}
      bodyClassName="flex items-center gap-5"
    >
      <DonutChart
        segments={VALIDATION_STATUS_OVERVIEW.items}
        strokeWidth={16}
        ariaLabel={legendItems.map((i) => `${i.label}: ${i.valueLabel}`).join(", ")}
        className="w-24 sm:w-28 xl:w-24"
      />
      <ChartLegend items={legendItems} stacked valuePosition="below" className="min-w-0 flex-1" />
    </DashboardPanel>
  );
}
