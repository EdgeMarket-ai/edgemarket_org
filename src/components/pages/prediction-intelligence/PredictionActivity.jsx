"use client";

import { useState } from "react";
import { PREDICTION_ACTIVITY as DATA } from "@/constants/predictionIntelligence";
import Panel from "./Panel";

const { ranges, labels, series, max } = DATA;
const TICKS = [120, 100, 80, 60, 40, 20, 0];
const y = (v) => 100 - (v / max) * 100;
const path = (values) => values.map((v, i) => `${i ? "L" : "M"}${(i * 100) / (values.length - 1)} ${y(v)}`).join("");

export default function PredictionActivity({ className }) {
  // Only switches the active tab; fetch data for the chosen range here.
  const [range, setRange] = useState(ranges[0]);

  const tabs = (
    <div className="flex gap-1 rounded-lg border border-borderPrimary p-0.5">
      {ranges.map((r) => (
        <button key={r} type="button" aria-pressed={r === range} onClick={() => setRange(r)}
          className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${r === range ? "bg-actionPrimary text-textOnAction" : "text-textSecondary hover:bg-bgActive"}`}>
          {r}
        </button>
      ))}
    </div>
  );

  return (
    <Panel title="Prediction Activity" action={tabs} className={className}>
      <div className="flex min-h-40 flex-1 gap-2">
        <div className="flex flex-col justify-between text-right text-[10px] leading-none text-textSecondary">
          {TICKS.map((t) => <span key={t}>{t ? `${t}K` : 0}</span>)}
        </div>
        <div className="relative flex-1">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Predictions over time by source" className="absolute inset-0 h-full w-full overflow-visible">
            <g className="text-textPlaceholder" stroke="currentColor" strokeOpacity="0.25">
              {TICKS.map((t) => <path key={t} d={`M0 ${y(t)}H100`} vectorEffect="non-scaling-stroke" />)}
            </g>
            {series.map((s) => (
              <g key={s.label} className={s.text} stroke="currentColor">
                <path d={`${path(s.values)}V100H0Z`} fill="currentColor" fillOpacity="0.08" stroke="none" />
                <path d={path(s.values)} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
          </svg>
        </div>
      </div>
      <div className="mt-2 flex justify-between pl-8 text-[10px] text-textSecondary">
        {labels.map((l) => <span key={l}>{l}</span>)}
      </div>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[11px] text-textPrimary">
        {series.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span className={`h-1 w-4 rounded-full bg-current ${s.text}`} />
            {s.label}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
