"use client";

import { useState } from "react";
import LineChart from "@/components/charts/LineChart";
import DashboardPanel from "@/components/common/DashboardPanel";
import DeltaValue from "@/components/common/DeltaValue";
import SegmentedControl from "@/components/common/SegmentedControl";
import { YES_PROBABILITY_TREND } from "@/constants/predictionIntelligence";

const formatPercent = (tick) => `${tick}%`;

/**
 * Average Yes probability trend with a range switch and headline summary.
 */
export default function YesProbabilityTrendCard({ className = "" }) {
  const [range, setRange] = useState(YES_PROBABILITY_TREND.defaultRange);
  const current = YES_PROBABILITY_TREND.data[range];
  const { summary } = YES_PROBABILITY_TREND;

  return (
    <DashboardPanel
      id="yes-probability-trend"
      titleId="yes-probability-trend-title"
      title={YES_PROBABILITY_TREND.title}
      info={YES_PROBABILITY_TREND.infoLabel}
      headerAction={
        <SegmentedControl
          options={YES_PROBABILITY_TREND.ranges}
          value={range}
          onChange={setRange}
          ariaLabel="Yes probability time range"
        />
      }
      className={className}
    >
      <LineChart
        series={[{ id: "yes", label: summary.label, tone: "blue", data: current.values }]}
        xLabels={current.xLabels}
        yTicks={YES_PROBABILITY_TREND.yTicks}
        yFormatter={formatPercent}
        showDots
        plotClassName="h-32"
        strokeWidth={1.75}
        ariaLabel={`${YES_PROBABILITY_TREND.title} over ${range}`}
      />

      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-borderPrimary pt-3">
        <span className="font-fontPrimary text-2xl font-semibold tabular-nums text-textPrimary">
          {summary.value}
        </span>
        <span className="text-xs text-textPrimary">{summary.label}</span>
        <span className="flex items-center gap-1.5 text-xs">
          <DeltaValue value={summary.delta} />
          <span className="text-textSecondary">{summary.caption}</span>
        </span>
      </div>
    </DashboardPanel>
  );
}
