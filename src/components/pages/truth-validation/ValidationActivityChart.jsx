"use client";

import { useState } from "react";
import { LuInfo } from "react-icons/lu";
import Card from "@/components/common/Card";
import { VALIDATION_ACTIVITY as DATA } from "@/constants/truthValidation";

function formatTick(val) {
  if (val === 0) return "0";
  return val >= 1000 ? `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}K` : String(val);
}

function buildLinePath(values, max) {
  return values
    .map((v, i) => `${i ? "L" : "M"}${(i * 100) / (values.length - 1)} ${100 - (v / max) * 100}`)
    .join("");
}

/**
 * Multi-series glowing line chart for Validation Activity with 7D/30D/90D/1Y range tabs.
 */
export default function ValidationActivityChart({ className = "" }) {
  const [range, setRange] = useState(DATA.defaultRange);
  const current = DATA.data[range] || DATA.data[DATA.defaultRange];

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
                r === range
                  ? "bg-actionPrimary text-textOnAction"
                  : "text-textSecondary hover:text-textPrimary"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-h-48 flex-1 gap-3">
        <div className="flex flex-col justify-between text-[11px] tabular-nums text-textSecondary">
          {DATA.yTicks.map((t) => (
            <span key={t} className="leading-none">
              {formatTick(t)}
            </span>
          ))}
        </div>

        <div className="relative flex-1">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            role="img"
            aria-label="Validation activity over time"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {DATA.yTicks.map((t) => {
              const y = 100 - (t / DATA.max) * 100;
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

            {DATA.seriesMeta.map((meta) => {
              const values = current.series[meta.key];
              const path = buildLinePath(values, DATA.max);
              return (
                <g key={meta.key}>
                  <path
                    d={path}
                    fill="none"
                    stroke={meta.color}
                    strokeWidth="2.2"
                    vectorEffect="non-scaling-stroke"
                  />
                  {values.map((v, idx) => (
                    <circle
                      key={idx}
                      cx={(idx * 100) / (values.length - 1)}
                      cy={100 - (v / DATA.max) * 100}
                      r="1.15"
                      fill={meta.color}
                    />
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="mt-2 flex justify-between pl-9 text-[11px] text-textSecondary">
        {current.labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>

      <ul className="mt-3 flex flex-wrap justify-center gap-6 text-xs text-textPrimary">
        {DATA.seriesMeta.map((meta) => (
          <li key={meta.key} className="flex items-center gap-2">
            <span className="h-2.5 w-6 rounded-full" style={{ backgroundColor: meta.color }} />
            <span>{meta.label}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
