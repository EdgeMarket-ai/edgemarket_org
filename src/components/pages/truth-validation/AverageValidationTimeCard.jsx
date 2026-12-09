import LineChart from "@/components/charts/LineChart";
import DashboardPanel from "@/components/common/DashboardPanel";
import DeltaValue from "@/components/common/DeltaValue";
import { AVERAGE_VALIDATION_TIME } from "@/constants/truthValidation";

const formatHours = (tick) => `${tick}h`;

/**
 * Headline average validation time with its recent trend.
 */
export default function AverageValidationTimeCard({ className = "" }) {
  const { headline } = AVERAGE_VALIDATION_TIME;

  return (
    <DashboardPanel
      titleId="average-validation-time-title"
      title={AVERAGE_VALIDATION_TIME.title}
      className={className}
      bodyClassName="flex flex-col"
    >
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-fontPrimary text-3xl font-semibold tabular-nums text-textPrimary">
          {headline.value}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-textSecondary">
          <DeltaValue value={headline.delta} trend={headline.trend} tone={headline.deltaTone} />
          {headline.caption}
        </span>
      </p>

      <LineChart
        series={[{ id: "time", label: AVERAGE_VALIDATION_TIME.title, tone: "blue", data: AVERAGE_VALIDATION_TIME.data }]}
        xLabels={AVERAGE_VALIDATION_TIME.xLabels}
        yTicks={AVERAGE_VALIDATION_TIME.yTicks}
        yFormatter={formatHours}
        showArea
        showDots
        plotClassName="h-36"
        strokeWidth={1.75}
        ariaLabel={`${AVERAGE_VALIDATION_TIME.title} trend`}
        className="mt-5"
      />

      <p className="mt-auto pt-5 text-xs leading-relaxed text-textSecondary">
        {AVERAGE_VALIDATION_TIME.footnote}
      </p>
    </DashboardPanel>
  );
}
