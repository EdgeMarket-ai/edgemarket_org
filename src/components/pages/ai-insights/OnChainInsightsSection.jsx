"use client";

import { useState } from "react";
import Link from "next/link";
import { LuArrowDownRight, LuArrowRight, LuArrowUp, LuArrowUpRight, LuInfo, LuLayers, LuRadio } from "react-icons/lu";
import Card from "@/components/common/Card";
import { ONCHAIN_INSIGHTS_DATA as DATA } from "@/constants/aiInsights";
import { Icon } from "./icons";

const SIGNAL_STYLES = {
  verify: "border-badgeVerify/40 bg-badgeVerify/15 text-badgeVerify",
  blue: "border-accentBlue/40 bg-accentBlue/15 text-accentBlue",
  purple: "border-accentPurple/40 bg-accentPurple/15 text-accentPurple",
};

function toPoints(values, min, max) {
  return values.map((v, i) => ({
    x: (i * 100) / (values.length - 1),
    y: 100 - ((v - min) / (max - min)) * 100,
  }));
}

/**
 * On-Chain Insights tab view for /ai-insights matching the client reference layout.
 */
export default function OnChainInsightsSection() {
  const [range, setRange] = useState(DATA.activityTrend.defaultRange);
  const current = DATA.activityTrend.data[range] || DATA.activityTrend.data[DATA.activityTrend.defaultRange];
  const points = toPoints(current.values, DATA.activityTrend.min, DATA.activityTrend.max);
  const linePath = points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");
  const totalNetworks = DATA.networks.items.reduce((sum, x) => sum + x.value, 0);

  return (
    <div className="space-y-4">
      {/* Row 1: On-Chain Activity Trend + Capital Flow (24h) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              {DATA.activityTrend.title}
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <div className="flex items-center gap-1 rounded-lg bg-bgSurface p-1">
              {DATA.activityTrend.ranges.map((r) => (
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
              {DATA.activityTrend.yTicks.map((t) => (
                <span key={t} className="leading-none">{t}M</span>
              ))}
            </div>
            <div className="relative flex-1">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="On-chain activity trend" className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                  <linearGradient id="onchain-trend-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#10e56f" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#10e56f" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {DATA.activityTrend.yTicks.map((t) => {
                  const y = 100 - ((t - DATA.activityTrend.min) / (DATA.activityTrend.max - DATA.activityTrend.min)) * 100;
                  return (
                    <line key={t} x1="0" x2="100" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.12" className="text-textSecondary" vectorEffect="non-scaling-stroke" />
                  );
                })}
                <path d={`${linePath}V100H0Z`} fill="url(#onchain-trend-fill)" />
                <path d={linePath} fill="none" stroke="#10e56f" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="absolute right-2 bottom-4 rounded-lg border border-badgeVerify/40 bg-bgSecondary/90 px-2.5 py-1 text-center shadow-lg backdrop-blur-sm">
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

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              {DATA.capitalFlow.title}
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <span className="font-fontPrimary text-lg font-bold text-badgeVerify">
              {DATA.capitalFlow.headline}
            </span>
          </div>

          <div className="grid flex-1 grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <dl className="divide-y divide-borderPrimary text-xs">
              {DATA.capitalFlow.rows.map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2.5">
                  <dt className="flex items-center gap-2 text-textSecondary">
                    {row.type === "in" && <LuArrowUpRight aria-hidden="true" className="h-4 w-4 text-badgeVerify" />}
                    {row.type === "out" && <LuArrowDownRight aria-hidden="true" className="h-4 w-4 text-danger" />}
                    {row.type === "net" && <LuLayers aria-hidden="true" className="h-4 w-4 text-textSecondary" />}
                    {row.label}
                  </dt>
                  <dd className={`font-bold tabular-nums ${row.type === "net" ? "text-badgeVerify" : "text-textPrimary"}`}>
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="relative flex h-28 items-center gap-1.5 border-y border-borderPrimary/60 px-2">
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-borderPrimary" />
              {DATA.capitalFlow.bars.map((val, idx) => {
                const positive = val >= 0;
                const height = Math.abs(val);
                return (
                  <div key={idx} className="relative flex h-full flex-1 flex-col justify-center">
                    <span
                      className={`w-full rounded-xs ${positive ? "mb-auto mt-[50%] -translate-y-full bg-badgeVerify" : "mt-[50%] bg-danger"}`}
                      style={{ height: `${height / 2}%` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      {/* Row 2: Whale Activity + Top On-Chain Signals */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            {DATA.whaleActivity.title}
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="grid flex-1 grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accentPurple/15 text-accentPurple">
                <Icon name="fish" className="h-8 w-8" />
              </span>
              <div>
                <p className="font-fontPrimary text-2xl font-bold leading-none text-textPrimary">
                  {DATA.whaleActivity.count}
                </p>
                <p className="mt-1 text-[11px] text-textSecondary">{DATA.whaleActivity.subtitle}</p>
                <p className="mt-1 inline-flex items-center gap-0.5 text-xs font-semibold text-badgeVerify">
                  <LuArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
                  {DATA.whaleActivity.change}
                </p>
              </div>
            </div>

            <dl className="divide-y divide-borderPrimary text-xs">
              {DATA.whaleActivity.metrics.map((m) => (
                <div key={m.label} className="flex items-center justify-between py-1.5">
                  <dt className="text-textSecondary">{m.label}</dt>
                  <dd className="font-bold tabular-nums text-textPrimary">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              Top On-Chain Signals
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <Link href="/trending-markets" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
              View all <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-xs text-textPrimary">
              <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
                <tr>
                  <th scope="col" className="pb-2 pr-2 text-left font-normal">#</th>
                  <th scope="col" className="pb-2 pr-3 text-left font-normal">Asset</th>
                  <th scope="col" className="pb-2 pr-3 text-center font-normal">Signal</th>
                  <th scope="col" className="pb-2 text-left font-normal">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderPrimary">
                {DATA.topSignals.map((row) => (
                  <tr key={row.rank}>
                    <td className="py-2 pr-2 text-textSecondary">{row.rank}</td>
                    <td className="py-2 pr-3">
                      <span className="inline-flex items-center gap-2 font-semibold text-textPrimary">
                        <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ backgroundColor: row.color }}>
                          <Icon name={row.icon} className="h-3 w-3" />
                        </span>
                        {row.symbol}
                      </span>
                    </td>
                    <td className="py-2 pr-3 text-center">
                      <span className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${SIGNAL_STYLES[row.tone] || SIGNAL_STYLES.blue}`}>
                        {row.signal}
                      </span>
                    </td>
                    <td className="py-2 text-textSecondary">{row.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Row 3: On-Chain Metrics Overview + On-Chain Activity by Network */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            On-Chain Metrics Overview
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
            {DATA.metricsOverview.map((m) => (
              <div key={m.label} className="flex items-center gap-3 rounded-xl border border-borderPrimary bg-bgSurface/60 p-3">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ backgroundColor: `${m.color}20`, color: m.color }}
                >
                  <Icon name={m.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-textSecondary">{m.label}</p>
                  <p className="font-fontPrimary text-lg font-bold leading-tight text-textPrimary">{m.value}</p>
                  <p className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-semibold text-badgeVerify">
                    <LuArrowUp aria-hidden="true" className="h-3 w-3" />
                    {m.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            {DATA.networks.title}
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="flex flex-1 flex-wrap items-center justify-center gap-5">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full -rotate-90">
                {DATA.networks.items.map((item, i) => {
                  const offset = DATA.networks.items.slice(0, i).reduce((sum, x) => sum + x.value, 0);
                  const size = (item.value / totalNetworks) * 100;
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
                      strokeDashoffset={(-offset / totalNetworks) * 100}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="font-fontPrimary text-xl font-bold leading-none text-textPrimary">
                  {DATA.networks.total}
                </p>
                <p className="mt-1 text-[11px] text-textSecondary">{DATA.networks.subtitle}</p>
              </div>
            </div>

            <ul className="min-w-48 flex-1 space-y-2 text-xs">
              {DATA.networks.items.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="min-w-0 flex-1 truncate text-textSecondary">{item.label}</span>
                  <span className="w-12 text-right font-semibold tabular-nums text-textPrimary">{item.count}</span>
                  <span className="w-12 text-right tabular-nums text-textSecondary">{item.share}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      {/* Row 4: Top Token Flows (24h) + Smart Contract Activity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            Top Token Flows (24h)
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <table className="w-full text-xs text-textPrimary">
            <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
              <tr>
                <th scope="col" className="pb-2 pr-2 text-left font-normal">#</th>
                <th scope="col" className="pb-2 pr-3 text-left font-normal">Token</th>
                <th scope="col" className="pb-2 pr-3 text-right font-normal">Net Flow (USD)</th>
                <th scope="col" className="pb-2 text-right font-normal">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderPrimary">
              {DATA.tokenFlows.map((row) => (
                <tr key={row.rank}>
                  <td className="py-2 pr-2 text-textSecondary">{row.rank}</td>
                  <td className="py-2 pr-3">
                    <span className="inline-flex items-center gap-2 font-semibold text-textPrimary">
                      <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ backgroundColor: row.color }}>
                        <Icon name={row.icon} className="h-3 w-3" />
                      </span>
                      {row.symbol}
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-right font-bold tabular-nums text-badgeVerify">{row.flow}</td>
                  <td className="py-2 text-right font-semibold tabular-nums text-badgeVerify">
                    <span className="inline-flex items-center gap-0.5">
                      <LuArrowUp aria-hidden="true" className="h-3 w-3" />
                      {row.change}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              Smart Contract Activity
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <Link href="/trending-markets" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
              View all <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <table className="w-full text-xs text-textPrimary">
            <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
              <tr>
                <th scope="col" className="pb-2 pr-3 text-left font-normal">Category</th>
                <th scope="col" className="pb-2 pr-3 text-right font-normal">Interactions (24h)</th>
                <th scope="col" className="pb-2 text-right font-normal">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderPrimary">
              {DATA.contractActivity.map((row) => (
                <tr key={row.category}>
                  <td className="py-2 pr-3">
                    <span className="inline-flex items-center gap-2 font-medium text-textPrimary">
                      <span style={{ color: row.color }}>
                        <Icon name={row.icon} className="h-4 w-4" />
                      </span>
                      {row.category}
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-right font-semibold tabular-nums text-textPrimary">{row.interactions}</td>
                  <td className="py-2 text-right font-semibold tabular-nums text-badgeVerify">
                    <span className="inline-flex items-center gap-0.5">
                      <LuArrowUp aria-hidden="true" className="h-3 w-3" />
                      {row.change}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      {/* Row 5: Live On-Chain Intelligence Feed */}
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-accentBlue/15 text-accentCyan">
              <LuRadio aria-hidden="true" className="h-4 w-4" />
            </span>
            Live On-Chain Intelligence Feed
          </h2>
          <Link href="/truth-validation" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
            View all activity <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-xs text-textPrimary">
            <thead className="border-y border-borderPrimary text-[11px] text-textSecondary">
              <tr>
                <th scope="col" className="py-2 pl-2 text-left font-normal">Time</th>
                <th scope="col" className="py-2 text-left font-normal">Network</th>
                <th scope="col" className="py-2 pl-3 text-left font-normal">Event</th>
                <th scope="col" className="py-2 pr-3 text-right font-normal">Value</th>
                <th scope="col" className="py-2 pr-2 text-center font-normal">Signal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderPrimary">
              {DATA.feed.map((row) => (
                <tr key={row.event}>
                  <td className="w-24 whitespace-nowrap py-2.5 pl-2 text-[11px] text-textSecondary">{row.time}</td>
                  <td className="w-20 py-2.5">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-textPrimary">
                      <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ backgroundColor: row.color }}>
                        <Icon name={row.icon} className="h-3 w-3" />
                      </span>
                      {row.network}
                    </span>
                  </td>
                  <td className="py-2.5 pl-3 pr-3 font-medium text-textPrimary">{row.event}</td>
                  <td className="w-28 whitespace-nowrap py-2.5 pr-3 text-right font-semibold tabular-nums text-textPrimary">{row.value}</td>
                  <td className="w-36 py-2.5 pr-2 text-center">
                    <span className={`inline-block w-32 rounded-md border py-0.5 text-[11px] font-semibold ${SIGNAL_STYLES[row.tone] || SIGNAL_STYLES.blue}`}>
                      {row.signal}
                    </span>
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
