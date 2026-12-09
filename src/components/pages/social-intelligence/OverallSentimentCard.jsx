import { LuInfo } from "react-icons/lu";
import ChartLegend from "@/components/charts/ChartLegend";
import GaugeChart from "@/components/charts/GaugeChart";
import StackedBar from "@/components/charts/StackedBar";
import DashboardPanel from "@/components/common/DashboardPanel";
import DeltaValue from "@/components/common/DeltaValue";
import { OVERALL_SENTIMENT } from "@/constants/socialIntelligence";
import { TONES } from "@/constants/tones";

const legendItems = OVERALL_SENTIMENT.breakdown.map((item) => ({
  ...item,
  valueLabel: `${item.value}%`,
}));

/** Muted tone has no TONES entry; neutral text falls back to secondary. */
const valueTextClass = (tone) => TONES[tone]?.text || "text-textSecondary";

/**
 * Net sentiment gauge with breakdown legend and a bullish / neutral / bearish distribution bar.
 */
export default function OverallSentimentCard({ className = "" }) {
  const { headline, breakdown } = OVERALL_SENTIMENT;

  return (
    <DashboardPanel
      titleId="overall-sentiment-title"
      title={OVERALL_SENTIMENT.title}
      info={OVERALL_SENTIMENT.infoLabel}
      className={className}
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
        <GaugeChart
          segments={breakdown}
          ariaLabel={`${headline.value} ${headline.label}`}
          className="w-44"
        >
          <span className="font-fontPrimary text-3xl font-bold text-textPrimary">{headline.value}</span>
          <span className="text-base font-semibold text-badgeVerify">{headline.label}</span>
          <span className="mt-1 flex items-center gap-1 text-11 text-textSecondary">
            <DeltaValue value={headline.delta} trend={headline.trend} />
            {headline.caption}
          </span>
        </GaugeChart>
        <ChartLegend items={legendItems} stacked />
      </div>

      <div className="mt-5 border-t border-borderPrimary pt-4">
        <h3 className="flex items-center gap-2 text-13 font-medium text-textPrimary">
          {OVERALL_SENTIMENT.distributionTitle}
          <LuInfo
            role="img"
            aria-label={OVERALL_SENTIMENT.distributionInfo}
            title={OVERALL_SENTIMENT.distributionInfo}
            className="h-3.5 w-3.5 text-textPlaceholder"
          />
        </h3>
        <StackedBar
          segments={breakdown}
          size="lg"
          label={legendItems.map((i) => `${i.label} ${i.valueLabel}`).join(", ")}
          className="mt-3"
        />
        <div className="mt-2 flex text-xs tabular-nums" aria-hidden="true">
          {breakdown.map((item) => (
            <span
              key={item.id}
              className={`whitespace-nowrap text-center first:text-left last:text-right ${valueTextClass(item.tone)}`}
              style={{ width: `${item.value}%` }}
            >
              {item.value}%
            </span>
          ))}
        </div>
      </div>
    </DashboardPanel>
  );
}
