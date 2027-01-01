"use client";

import { useState } from "react";
import { LuInfo } from "react-icons/lu";
import Card from "@/components/common/Card";
import { ACCURACY_TREND as DATA } from "@/constants/intelligenceRankings";

function toPoints(values, min, max) {
  return values.map((v, i) => ({
    x: (i * 100) / (values.length - 1),
    y: 100 - ((v - min) / (max - min)) * 100,
  }));
}

/**
 * Accuracy Trend (All Contributors) glowing green area chart with 30D / 90D / 1Y tabs.
 */
export default function AccuracyTrendCard({ className = "" }) {
  const [range, setRange] = useState(DATA.defaultRange);
  const current = DATA.data[range] || DATA.data[DATA.defaultRange];
  const points = toPoints(current.values, DATA.min, DATA.max);
  const linePath = points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");

  return (
    <Card className={`flex min-w-0 flex-col p-4 ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
          {DATA.title}
          <LuInfo aria-hidden="true" title={DATA.infoLabel} className="h-3.5 w-3.5 shrink-0 text-textSecondary" />
        </h2>

        <div className="flex items-center gap-1 rounded-lg bg-bgSurface p-1">
          {DATA.ranges.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={r === range}
              onClick={() => setRange(r)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                r === range ? "bg-actionPrimary text-textOnAction" : "text-textSecondary hover:text-textPrimary"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-h-44 flex-1 gap-3">
        <div className="flex flex-col justify-between text-[11px] tabular-nums text-textSecondary">
          {DATA.yTicks.map((t) => (
            <span key={t} className="leading-none">{t}%</span>
          ))}
        </div>

        <div className="relative flex-1">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            role="img"
            aria-label="Accuracy trend over time"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="accuracy-trend-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#10e56f" stopOpacity="0.4" />
                <stop offset="1" stopColor="#10e56f" stopOpacity="0" />
              </linearGradient>
            </defs>

            {DATA.yTicks.map((t) => {
              const y = 100 - ((t - DATA.min) / (DATA.max - DATA.min)) * 100;
              return (
                <line
                  key={t}
                  x1="0"
                  x2="100"
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.12"
                  className="text-textSecondary"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}

            <path d={`${linePath}V100H0Z`} fill="url(#accuracy-trend-fill)" />
            <path d={linePath} fill="none" stroke="#10e56f" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
          </svg>

          <div className="absolute right-2 top-3 rounded-lg border border-badgeVerify/40 bg-bgSecondary/90 px-2.5 py-1.5 text-center shadow-lg backdrop-blur-sm">
            <p className="font-fontPrimary text-sm font-bold leading-none text-textPrimary">{current.headline}</p>
            <p className="mt-0.5 text-[11px] font-semibold text-badgeVerify">{current.delta}</p>
          </div>
        </div>
      </div>

      <div className="mt-2 flex justify-between pl-8 text-[10px] text-textSecondary">
        {current.labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </Card>
  );
}
