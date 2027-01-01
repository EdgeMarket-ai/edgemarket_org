"use client";

import { useState } from "react";
import Link from "next/link";
import { LuArrowDown, LuArrowRight, LuArrowUp, LuEqual, LuInfo, LuRadio, LuTrendingDown, LuTrendingUp } from "react-icons/lu";
import Card from "@/components/common/Card";
import Sparkline from "@/components/pages/global-sentiment/Sparkline";
import { FORECASTS_DATA as DATA } from "@/constants/aiInsights";
import { Icon } from "./icons";

function toPoints(values, min, max) {
  return values.map((v, i) => ({
    x: (i * 100) / (values.length - 1),
    y: 100 - ((v - min) / (max - min)) * 100,
  }));
}

function ConfidenceBadge({ level }) {
  const isHigh = level === "High";
  return (
    <span
      className={`inline-block w-20 rounded-md border py-0.5 text-center text-[11px] font-semibold ${
        isHigh
          ? "border-badgeVerify/40 bg-badgeVerify/15 text-badgeVerify"
          : "border-accentBlue/40 bg-accentBlue/15 text-accentBlue"
      }`}
    >
      {level}
    </span>
  );
}

/**
 * Forecasts tab view for /ai-insights matching the client reference layout.
 */
export default function ForecastsSection() {
  const [range, setRange] = useState(DATA.performance.defaultRange);
  const [latestFilter, setLatestFilter] = useState(DATA.latestFilters[0]);

  const currentPerf = DATA.performance.data[range] || DATA.performance.data[DATA.performance.defaultRange];
  const perfPoints = toPoints(currentPerf.values, DATA.performance.min, DATA.performance.max);
  const perfPath = perfPoints.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");

  const totalDist = DATA.distribution.items.reduce((sum, x) => sum + x.value, 0);

  const filteredLatest =
    latestFilter === "All"
      ? DATA.latest
      : DATA.latest.filter((row) => row.category === latestFilter);

  return (
    <div className="space-y-4">
      {/* Row 1: Forecast Performance + Forecast Distribution */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              {DATA.performance.title}
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <div className="flex items-center gap-1 rounded-lg bg-bgSurface p-1">
              {DATA.performance.ranges.map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={r === range}
                  onClick={() => setRange(r)}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                    r === range ? "bg-actionPrimary text-textOnAction" : "text-textSecondary hover:text-textPrimary"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-36 flex-1 gap-3">
            <div className="flex flex-col justify-between text-[10px] tabular-nums text-textSecondary">
              {DATA.performance.yTicks.map((t) => (
                <span key={t} className="leading-none">{t}%</span>
              ))}
            </div>
            <div className="relative flex-1">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Forecast performance" className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                  <linearGradient id="forecast-perf-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#10e56f" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#10e56f" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {DATA.performance.yTicks.map((t) => {
                  const y = 100 - ((t - DATA.performance.min) / (DATA.performance.max - DATA.performance.min)) * 100;
                  return (
                    <line key={t} x1="0" x2="100" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.12" className="text-textSecondary" vectorEffect="non-scaling-stroke" />
                  );
                })}
                <path d={`${perfPath}V100H0Z`} fill="url(#forecast-perf-fill)" />
                <path d={perfPath} fill="none" stroke="#10e56f" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="absolute right-2 bottom-4 rounded-lg border border-badgeVerify/40 bg-bgSecondary/90 px-2.5 py-1 text-center shadow-lg backdrop-blur-sm">
                <p className="font-fontPrimary text-sm font-bold leading-none text-textPrimary">{currentPerf.headline}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-badgeVerify">{currentPerf.sublabel}</p>
              </div>
            </div>
          </div>

          <div className="mt-2 flex justify-between pl-8 text-[10px] text-textSecondary">
            {currentPerf.labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            {DATA.distribution.title}
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="flex flex-1 flex-wrap items-center justify-center gap-5">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full -rotate-90">
                {DATA.distribution.items.map((item, i) => {
                  const offset = DATA.distribution.items.slice(0, i).reduce((sum, x) => sum + x.value, 0);
                  const size = (item.value / totalDist) * 100;
                  return (
                    <circle
                      key={item.label}
                      cx="50"
                      cy="50"
                      r="41"
                      fill="none"
                      strokeWidth="12"
                      pathLength="100"
                      stroke={item.color}
                      strokeDasharray={`${size} ${100 - size}`}
                      strokeDashoffset={(-offset / totalDist) * 100}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="font-fontPrimary text-xl font-bold leading-none text-textPrimary">
                  {DATA.distribution.total}
                </p>
                <p className="mt-1 text-[11px] text-textSecondary">{DATA.distribution.subtitle}</p>
              </div>
            </div>

            <ul className="min-w-44 flex-1 space-y-2 text-xs">
              {DATA.distribution.items.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="truncate text-textSecondary">{item.label}</span>
                  <span className="ml-auto font-bold tabular-nums text-textPrimary">{item.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      {/* Row 2: Top Forecasts (Next 7 Days) + Forecasts by Category */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              Top Forecasts (Next 7 Days)
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <Link href="/prediction-intelligence" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
              View all <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[26rem] text-xs text-textPrimary">
              <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
                <tr>
                  <th scope="col" className="pb-2 pr-2 text-left font-normal">#</th>
                  <th scope="col" className="pb-2 pr-3 text-left font-normal">Asset / Market</th>
                  <th scope="col" className="pb-2 pr-3 text-left font-normal">Prediction</th>
                  <th scope="col" className="pb-2 pr-3 text-right font-normal">Probability</th>
                  <th scope="col" className="pb-2 text-center font-normal">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderPrimary">
                {DATA.topForecasts.map((row) => (
                  <tr key={row.rank}>
                    <td className="py-2 pr-2 text-textSecondary">{row.rank}</td>
                    <td className="py-2 pr-3">
                      <span className="inline-flex items-center gap-2 font-semibold text-textPrimary">
                        <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ backgroundColor: row.color }}>
                          <Icon name={row.icon} className="h-3 w-3" />
                        </span>
                        {row.asset}
                      </span>
                    </td>
                    <td className="py-2 pr-3 font-bold tabular-nums text-badgeVerify">
                      <span className="inline-flex items-center gap-1">
                        <LuArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
                        {row.prediction}
                      </span>
                    </td>
                    <td className="py-2 pr-3 text-right font-semibold tabular-nums text-textPrimary">{row.probability}</td>
                    <td className="py-2 text-center">
                      <ConfidenceBadge level={row.confidence} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              Forecasts by Category
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <Link href="/trending-markets" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
              View all <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
            {DATA.categories.map((cat, i) => (
              <Card
                key={cat.name}
                variant="neon"
                tone={cat.tone}
                hover={false}
                className="flex flex-col justify-between overflow-hidden p-0"
              >
                <div className="flex items-center gap-3 p-3">
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                    style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                  >
                    <Icon name={cat.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-textPrimary">{cat.name}</h3>
                    <p className="text-[11px] text-textSecondary">{cat.count}</p>
                    <p className="text-[11px] font-semibold text-badgeVerify">{cat.accuracy}</p>
                  </div>
                </div>
                <Sparkline color={cat.color} id={`forecast-cat-${i}`} className="h-7" />
              </Card>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 3: Latest AI Forecasts + AI Forecast Overview */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              Latest AI Forecasts
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-bgSurface p-1">
              {DATA.latestFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={f === latestFilter}
                  onClick={() => setLatestFilter(f)}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                    f === latestFilter ? "bg-actionPrimary text-textOnAction" : "text-textSecondary hover:text-textPrimary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-xs text-textPrimary">
              <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
                <tr>
                  <th scope="col" className="pb-2 pr-2 text-left font-normal">Time</th>
                  <th scope="col" className="pb-2 pr-3 text-left font-normal">Market / Event</th>
                  <th scope="col" className="pb-2 pr-3 text-left font-normal">Forecast</th>
                  <th scope="col" className="pb-2 pr-3 text-right font-normal">Probability</th>
                  <th scope="col" className="pb-2 text-center font-normal">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderPrimary">
                {filteredLatest.map((row) => (
                  <tr key={`${row.time}-${row.market}`}>
                    <td className="whitespace-nowrap py-2 pr-2 text-[11px] text-textSecondary">{row.time}</td>
                    <td className="py-2 pr-3">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-textPrimary">
                        <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ backgroundColor: row.color }}>
                          <Icon name={row.icon} className="h-3 w-3" />
                        </span>
                        {row.market}
                      </span>
                    </td>
                    <td className={`py-2 pr-3 font-semibold whitespace-nowrap ${row.up ? "text-badgeVerify" : "text-danger"}`}>
                      <span className="inline-flex items-center gap-1">
                        {row.up ? <LuArrowUp aria-hidden="true" className="h-3 w-3" /> : <LuArrowDown aria-hidden="true" className="h-3 w-3" />}
                        {row.forecast}
                      </span>
                    </td>
                    <td className="py-2 pr-3 text-right font-semibold tabular-nums text-textPrimary">{row.probability}</td>
                    <td className="py-2 text-center">
                      <ConfidenceBadge level={row.confidence} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            AI Forecast Overview
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <ul className="flex flex-1 flex-col justify-around gap-4">
            {DATA.overview.map((item) => (
              <li key={item.label} className="flex items-center gap-3">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.type === "bull" && <LuTrendingUp aria-hidden="true" className="h-5 w-5" />}
                  {item.type === "bear" && <LuTrendingDown aria-hidden="true" className="h-5 w-5" />}
                  {item.type === "neutral" && <LuEqual aria-hidden="true" className="h-5 w-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-textPrimary">{item.label}</span>
                    <span className="tabular-nums text-textPrimary">{item.value}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-bgSurface">
                    <span
                      className="block h-full rounded-full"
                      style={{ width: `${item.value}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Row 4: Forecast Intelligence Feed */}
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-accentBlue/15 text-accentCyan">
              <LuRadio aria-hidden="true" className="h-4 w-4" />
            </span>
            Forecast Intelligence Feed
          </h2>
          <Link href="/data-api/forecasts" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
            View all forecasts <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[38rem] text-xs text-textPrimary">
            <thead className="border-y border-borderPrimary text-[11px] text-textSecondary">
              <tr>
                <th scope="col" className="py-2 pl-2 text-left font-normal">Time</th>
                <th scope="col" className="py-2 text-left font-normal">Type</th>
                <th scope="col" className="py-2 pl-3 text-left font-normal">Forecast Insight</th>
                <th scope="col" className="py-2 pr-3 text-right font-normal">Probability</th>
                <th scope="col" className="py-2 pr-2 text-center font-normal">Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderPrimary">
              {DATA.feed.map((row) => (
                <tr key={row.insight}>
                  <td className="w-24 whitespace-nowrap py-2.5 pl-2 text-[11px] text-textSecondary">{row.time}</td>
                  <td className="w-24 py-2.5 font-semibold text-textSecondary">{row.type}</td>
                  <td className="py-2.5 pl-3 pr-3 font-medium text-textPrimary">{row.insight}</td>
                  <td className="w-24 py-2.5 pr-3 text-right font-semibold tabular-nums text-textPrimary">{row.probability}</td>
                  <td className="w-28 py-2.5 pr-2 text-center">
                    <ConfidenceBadge level={row.confidence} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
