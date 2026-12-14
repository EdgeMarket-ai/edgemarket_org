import Sparkline from "@/components/charts/Sparkline";
import Card from "@/components/common/Card";
import { FORECAST_SNAPSHOT } from "@/constants/dataApiForecasts";

/**
 * "Forecast snapshot": YES probability and confidence for a sample forecast, beside a glowing trend line.
 */
export default function ForecastSnapshot() {
  const { title, yes, confidence, trend } = FORECAST_SNAPSHOT;

  return (
    <Card variant="neon" tone="blue" size="lg" hover={false} aria-labelledby="forecast-snapshot-title" className="sm:p-6">
      <h2 id="forecast-snapshot-title" className="font-fontPrimary text-2xl font-bold text-textPrimary">
        {title}
      </h2>

      <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-10">
        <Card variant="neon" tone="cyan" hover={false} className="sm:px-6 sm:py-5">
          <dl className="grid grid-cols-2 divide-x divide-borderInput">
            <div className="pr-6">
              <dt className="text-sm font-semibold text-accentCyan">{yes.label}</dt>
              <dd className="edge-text-glow mt-1 font-fontPrimary text-4xl font-bold text-accentCyan sm:text-5xl">
                {yes.value}
              </dd>
            </div>
            <div className="pl-6">
              <dt className="text-sm font-semibold text-textPrimary">{confidence.label}</dt>
              <dd className="mt-1 font-fontPrimary text-4xl font-bold text-textPrimary sm:text-5xl">{confidence.value}</dd>
            </div>
          </dl>
        </Card>

        <Sparkline
          data={trend}
          tone="cyan"
          glow
          showDots
          endRing
          strokeWidth={2}
          areaOpacity={0.3}
          className="h-24 w-full md:h-28"
        />
      </div>
    </Card>
  );
}
