"use client";

import { useState } from "react";
import ChartLegend from "@/components/charts/ChartLegend";
import LineChart from "@/components/charts/LineChart";
import DashboardPanel from "@/components/common/DashboardPanel";
import DeltaValue from "@/components/common/DeltaValue";
import SegmentedControl from "@/components/common/SegmentedControl";
import { VALIDATION_ACTIVITY } from "@/constants/truthValidation";
import { TONES } from "@/constants/tones";

/**
 * Daily validations by status with a range switch, legend and today's totals.
 */
export default function ValidationActivityCard({ className = "" }) {
  const [range, setRange] = useState(VALIDATION_ACTIVITY.defaultRange);
  const current = VALIDATION_ACTIVITY.data[range];
  const series = VALIDATION_ACTIVITY.seriesMeta.map((meta) => ({
    ...meta,
    data: current.series[meta.id],
  }));

  return (
    <DashboardPanel
      id="validation-activity"
      titleId="validation-activity-title"
      title={VALIDATION_ACTIVITY.title}
      info={VALIDATION_ACTIVITY.infoLabel}
      headerAction={
        <SegmentedControl
          options={VALIDATION_ACTIVITY.ranges}
          value={range}
          onChange={setRange}
          ariaLabel="Validation activity time range"
        />
      }
      className={className}
    >
      <LineChart
        series={series}
        xLabels={current.xLabels}
        yTicks={VALIDATION_ACTIVITY.yTicks}
        showDots
        plotClassName="h-36"
        strokeWidth={1.75}
        ariaLabel={`${VALIDATION_ACTIVITY.title} over ${range}`}
      />
      <ChartLegend
        items={VALIDATION_ACTIVITY.seriesMeta}
        marker="line"
        className="mt-4 justify-center"
      />

      <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-borderPrimary pt-4 sm:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4">
        {VALIDATION_ACTIVITY.summary.map((item) => (
          <div key={item.id} className="flex flex-col">
            <dt className="order-2 text-11 text-textSecondary">{item.label}</dt>
            <dd className={`order-1 font-fontPrimary text-2xl font-semibold tabular-nums ${TONES[item.tone].text}`}>
              {item.value}
            </dd>
            <dd className="order-3 mt-0.5">
              <DeltaValue value={item.delta} trend={item.trend} tone={item.deltaTone} className="text-11" />
            </dd>
          </div>
        ))}
      </dl>
    </DashboardPanel>
  );
}
