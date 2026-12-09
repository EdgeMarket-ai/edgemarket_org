import ChartLegend from "@/components/charts/ChartLegend";
import GaugeChart from "@/components/charts/GaugeChart";
import LineChart from "@/components/charts/LineChart";
import { GLOBAL_SENTIMENT } from "@/constants/overview";
import DashboardPanel from "@/components/common/DashboardPanel";

const legendItems = GLOBAL_SENTIMENT.breakdown.map((item) => ({
  ...item,
  valueLabel: `${item.value}%`,
}));

/**
 * Overall sentiment gauge with breakdown legend and a sentiment-over-time trend.
 */
export default function GlobalSentimentCard({ className = "" }) {
  const { headline, overTime } = GLOBAL_SENTIMENT;

  return (
    <DashboardPanel
      titleId="global-sentiment-title"
      title={GLOBAL_SENTIMENT.title}
      className={className}
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
        <GaugeChart
          segments={GLOBAL_SENTIMENT.breakdown}
          ariaLabel={`${headline.value} ${headline.label}`}
          className="w-40"
        >
          <span className="font-fontPrimary text-2xl font-bold text-textPrimary">
            {headline.value}
          </span>
          <span className="text-sm font-semibold text-badgeVerify">{headline.label}</span>
          <span className="mt-1 text-11 text-textSecondary">{headline.caption}</span>
        </GaugeChart>
        <ChartLegend items={legendItems} stacked />
      </div>

      <div className="mt-5 border-t border-borderPrimary pt-4">
        <h3 className="text-xs font-medium text-textPrimary">{overTime.title}</h3>
        <LineChart
          series={[{ id: "sentiment", label: overTime.title, tone: overTime.tone, data: overTime.data }]}
          xLabels={overTime.xLabels}
          yTicks={overTime.yTicks}
          yFormatter={(tick) => `${tick}%`}
          showArea
          plotClassName="h-20"
          strokeWidth={1.75}
          ariaLabel={overTime.title}
          className="mt-3"
        />
      </div>
    </DashboardPanel>
  );
}
