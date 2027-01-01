"use client";

import { useState } from "react";
import { SENTIMENT_COLORS, SENTIMENT_TIMELINE } from "@/constants/globalSentiment";
import Panel from "./Panel";

const { ranges, labels, series, max } = SENTIMENT_TIMELINE;
const TICKS = [80, 60, 40, 20, 0];

function linePath(values) {
  return values
    .map((v, i) => `${i ? "L" : "M"}${(i * 100) / (values.length - 1)} ${100 - (v / max) * 100}`)
    .join("");
}

export default function SentimentOverTime({ className }) {
  // Only switches the active tab; fetch data for the chosen range here.
  const [range, setRange] = useState(ranges[0]);

  const tabs = (
    <div className="flex gap-1">
      {ranges.map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => setRange(r)}
          aria-pressed={r === range}
          className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${r === range ? "bg-actionPrimary text-textOnAction" : "text-textSecondary hover:bg-bgSurface hover:text-textPrimary"}`}
        >
          {r}
        </button>
      ))}
    </div>
  );

  return (
    <Panel title="Sentiment Over Time" action={tabs} className={className}>
      <div className="flex min-h-40 flex-1 gap-2">
        <div className="flex flex-col justify-between text-[10px] text-textSecondary">
          {TICKS.map((t) => <span key={t} className="leading-none">{t}%</span>)}
        </div>
        <div className="relative flex-1">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Positive, neutral and negative sentiment over time" className="absolute inset-0 h-full w-full">
          {TICKS.map((t) => (
            <line key={t} x1="0" x2="100" y1={100 - (t / max) * 100} y2={100 - (t / max) * 100} stroke="currentColor" strokeOpacity="0.12" className="text-textSecondary" vectorEffect="non-scaling-stroke" />
          ))}
          {Object.entries(series).map(([key, values]) => (
            <g key={key}>
              <path d={`${linePath(values)}V100H0Z`} fill={SENTIMENT_COLORS[key]} fillOpacity="0.22" />
              <path d={linePath(values)} fill="none" stroke={SENTIMENT_COLORS[key]} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>
        </div>
      </div>
      <div className="mt-2 flex justify-between pl-8 text-[10px] text-textSecondary">
        {labels.map((l) => <span key={l}>{l}</span>)}
      </div>
      <ul className="mt-2 flex justify-center gap-6 text-[11px] capitalize text-textPrimary">
        {Object.keys(series).map((key) => (
          <li key={key} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: SENTIMENT_COLORS[key] }} />
            {key}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
