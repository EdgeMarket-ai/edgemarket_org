import ChartLegend from "@/components/charts/ChartLegend";
import DonutChart from "@/components/charts/DonutChart";
import DashboardPanel from "@/components/common/DashboardPanel";
import DeltaValue from "@/components/common/DeltaValue";
import { CONVICTION_LEVELS } from "@/constants/predictionIntelligence";

const legendItems = CONVICTION_LEVELS.items.map((item) => ({
  ...item,
  valueLabel: `${item.value}%`,
}));

/**
 * Donut of markets by conviction band, with the high-conviction headline count.
 */
export default function ConvictionLevelsCard({ className = "" }) {
  const { headline } = CONVICTION_LEVELS;

  return (
    <DashboardPanel
      id="conviction-levels"
      titleId="conviction-levels-title"
      title={CONVICTION_LEVELS.title}
      info={CONVICTION_LEVELS.infoLabel}
      className={className}
    >
      <div className="flex items-center gap-5 xl:gap-4">
        <DonutChart
          segments={CONVICTION_LEVELS.items}
          strokeWidth={16}
          ariaLabel={legendItems.map((i) => `${i.label}: ${i.valueLabel}`).join(", ")}
          className="w-24 sm:w-28 xl:w-20"
        />
        <ChartLegend items={legendItems} stacked valuePosition="end" className="min-w-0 flex-1" />
      </div>

      <div className="mt-4 border-t border-borderPrimary pt-3">
        <p className="font-fontPrimary text-2xl font-semibold tabular-nums text-accentBlue">
          {headline.value}
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-textSecondary">
          <span>{headline.label}</span>
          <span className="flex items-center gap-1.5">
            <DeltaValue value={headline.delta} />
            {headline.caption}
          </span>
        </p>
      </div>
    </DashboardPanel>
  );
}
