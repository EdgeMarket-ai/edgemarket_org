"use client";

import { useState } from "react";
import ChartLegend from "@/components/charts/ChartLegend";
import StackedAreaChart from "@/components/charts/StackedAreaChart";
import DashboardPanel from "@/components/common/DashboardPanel";
import SegmentedControl from "@/components/common/SegmentedControl";
import { SENTIMENT_OVER_TIME } from "@/constants/socialIntelligence";

/**
 * Stacked positive / neutral / negative share of mentions over time, with a range switch.
 */
export default function SentimentOverTimeCard({ className = "" }) {
  const [range, setRange] = useState(SENTIMENT_OVER_TIME.defaultRange);
  const current = SENTIMENT_OVER_TIME.data[range];
  const series = SENTIMENT_OVER_TIME.seriesMeta.map((meta) => ({
    ...meta,
    data: current.series[meta.id],
  }));

  return (
    <DashboardPanel
      id="sentiment-over-time"
      titleId="sentiment-over-time-title"
      title={SENTIMENT_OVER_TIME.title}
      info={SENTIMENT_OVER_TIME.infoLabel}
      headerAction={
        <SegmentedControl
          options={SENTIMENT_OVER_TIME.ranges}
          value={range}
          onChange={setRange}
          ariaLabel="Sentiment time range"
        />
      }
      className={className}
    >
      <StackedAreaChart
        series={series}
        xLabels={current.xLabels}
        showDots
        plotClassName="h-44 sm:h-48"
        ariaLabel={`${SENTIMENT_OVER_TIME.title} over ${range}`}
      />
      <ChartLegend
        items={SENTIMENT_OVER_TIME.legend}
        marker="bar"
        itemClassName="text-textPrimary"
        className="mt-5 justify-center"
      />
    </DashboardPanel>
  );
}
