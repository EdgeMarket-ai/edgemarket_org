"use client";

import { useState } from "react";
import { FaBitcoin } from "react-icons/fa6";
import { LuArrowUp, LuBrain, LuCheck, LuInfo } from "react-icons/lu";
import { MARKET_INSIGHT as DATA } from "@/constants/aiInsights";
import Card from "@/components/common/Card";

const x = (i) => (i * 100) / (DATA.points.length - 1);
const LINE = DATA.points.map((v, i) => `${i ? "L" : "M"}${x(i)} ${100 - v}`).join("");

export default function MarketInsight({ className = "" }) {
  // Only switches the active tab; fetch data for the chosen range here.
  const [range, setRange] = useState(DATA.defaultRange);
  const last = DATA.points[DATA.points.length - 1];

  return (
    <Card className={`min-w-0 p-3 sm:p-4 ${className}`}>
      <div className="flex items-center gap-3">
        <FaBitcoin aria-hidden="true" className="h-8 w-8 shrink-0 text-[#f7931a]" />
        <h2 className="text-base font-bold text-textPrimary">{DATA.title}</h2>
        <LuInfo aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-textSecondary" />
        <span className="ml-auto flex items-center gap-1 rounded-md border border-badgeVerify/40 bg-badgeVerify/15 px-2 py-1 text-[11px] font-semibold text-badgeVerify">
          <LuArrowUp aria-hidden="true" />{DATA.badge}
        </span>
      </div>

      <div className="mt-2 grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <div className="flex min-w-0 flex-col">
          <p className="flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-textPrimary">{DATA.price}</span>
            <span className="text-sm font-bold text-badgeVerify">{DATA.change}</span>
          </p>
          <div className="relative my-2 min-h-32 flex-1">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Bitcoin price trend" className="absolute inset-0 h-full w-full overflow-visible">
              <defs>
                <linearGradient id="ai-btc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#10e56f" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#10e56f" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${LINE}V100H0Z`} fill="url(#ai-btc)" />
              <path d={LINE} fill="none" stroke="#22f57a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <span aria-hidden="true" className="absolute right-0 h-2 w-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-white shadow-[0_0_8px_4px_#10e56f]" style={{ top: `${100 - last}%` }} />
          </div>
          <div className="flex justify-between">
            {DATA.ranges.map((r) => (
              <button key={r} type="button" aria-pressed={r === range} onClick={() => setRange(r)}
                className={`rounded-md px-3 py-1 text-[11px] font-semibold transition-colors ${r === range ? "bg-actionPrimary text-textOnAction" : "text-textSecondary hover:bg-bgSurface hover:text-textPrimary"}`}>
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-borderPrimary bg-bgSurface p-3">
          <h3 className="flex items-center gap-2 text-sm font-bold text-textPrimary">
            <LuBrain aria-hidden="true" className="h-5 w-5 text-accentPurple" />AI Insight
          </h3>
          <p className="mt-1 text-xs text-textSecondary">{DATA.summary}</p>
          <dl className="mt-2 divide-y divide-borderPrimary text-[11px]">
            {DATA.facts.map((f) => (
              <div key={f.label} className="flex gap-2 py-1.5">
                <dt className="flex w-24 shrink-0 items-start gap-2 font-semibold text-textPrimary">
                  <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-badgeVerify text-textOnAction">
                    <LuCheck aria-hidden="true" className="h-2.5 w-2.5" />
                  </span>
                  {f.label}
                </dt>
                <dd className="text-textSecondary">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Card>
  );
}
