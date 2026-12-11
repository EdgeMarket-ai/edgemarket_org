"use client";

import { useState } from "react";
import { LuInfo } from "react-icons/lu";
import ChartLegend from "@/components/charts/ChartLegend";
import LineChart from "@/components/charts/LineChart";
import SegmentedControl from "@/components/common/SegmentedControl";
import {
  ACTIVITY_RANGES,
  ACTIVITY_SERIES_META,
  INTELLIGENCE_ACTIVITY,
} from "@/constants/overview";
import DashboardPanel from "@/components/common/DashboardPanel";

/**
 * Multi-series activity chart with a 7D / 30D / 90D / 1Y range switch.
 */
export default function IntelligenceActivityCard({ className = "" }) {
  const [range, setRange] = useState(INTELLIGENCE_ACTIVITY.defaultRange);
  const current = INTELLIGENCE_ACTIVITY.ranges[range];
  const series = ACTIVITY_SERIES_META.map((meta) => ({
    ...meta,
    data: current.series[meta.id],
  }));

  return (
    <DashboardPanel
      titleId="intelligence-activity-title"
      title={
        <>
          {INTELLIGENCE_ACTIVITY.title}
          <LuInfo
            className="h-3.5 w-3.5 text-textPlaceholder"
            aria-label={INTELLIGENCE_ACTIVITY.infoLabel}
            role="img"
          />
        </>
      }
      headerAction={
        <SegmentedControl
          options={ACTIVITY_RANGES}
          value={range}
          onChange={setRange}
          ariaLabel="Activity time range"
        />
      }
      className={className}
    >
      <LineChart
        series={series}
        xLabels={current.xLabels}
        yTicks={INTELLIGENCE_ACTIVITY.yTicks}
        plotClassName="h-44 sm:h-52"
        showDots
        ariaLabel={`${INTELLIGENCE_ACTIVITY.title} over ${range}`}
      />
      <ChartLegend items={ACTIVITY_SERIES_META} marker="line" className="mt-5 justify-center" />
    </DashboardPanel>
  );
}
