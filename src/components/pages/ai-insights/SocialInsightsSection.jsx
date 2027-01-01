"use client";

import { useState } from "react";
import Link from "next/link";
import { FaRedditAlien, FaTelegram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { LuArrowDown, LuArrowRight, LuArrowUp, LuBadgeCheck, LuFlame, LuInfo, LuRadio } from "react-icons/lu";
import Card from "@/components/common/Card";
import { SOCIAL_INSIGHTS_DATA as DATA } from "@/constants/aiInsights";
import { Icon } from "./icons";

const SOURCE_ICONS = {
  x: FaXTwitter,
  telegram: FaTelegram,
  youtube: FaYoutube,
  reddit: FaRedditAlien,
  tiktok: FaTiktok,
};

const MEDAL_STYLES = {
  1: "bg-accentGold text-white",
  2: "bg-slate-400 text-slate-950",
  3: "bg-amber-700 text-white",
};

function toPoints(values, min, max) {
  return values.map((v, i) => ({
    x: (i * 100) / (values.length - 1),
    y: 100 - ((v - min) / (max - min)) * 100,
  }));
}

function SentimentBadge({ status }) {
  const isBullish = status === "Bullish";
  return (
    <span
      className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
        isBullish
          ? "border-badgeVerify/40 bg-badgeVerify/15 text-badgeVerify"
          : "border-borderPrimary bg-bgSurface text-textSecondary"
      }`}
    >
      {status}
    </span>
  );
}

/**
 * Social Insights tab view for /ai-insights matching the client reference layout.
 */
export default function SocialInsightsSection() {
  const [trendRange, setTrendRange] = useState(DATA.trend.defaultRange);
  const [activityMetric, setActivityMetric] = useState(DATA.activity.defaultMetric);

  const currentTrend = DATA.trend.data[trendRange] || DATA.trend.data[DATA.trend.defaultRange];
  const trendPoints = toPoints(currentTrend.values, DATA.trend.min, DATA.trend.max);
  const trendPath = trendPoints.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");

  const totalSentiment = DATA.sentiment.items.reduce((sum, x) => sum + x.value, 0);
  const totalSources = DATA.sources.items.reduce((sum, x) => sum + x.value, 0);
  const bars = DATA.activity.series[activityMetric] || DATA.activity.series[DATA.activity.defaultMetric];

  return (
    <div className="space-y-4">
      {/* Row 1: Social Sentiment + Sentiment Trend */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            {DATA.sentiment.title}
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="flex flex-1 flex-wrap items-center justify-center gap-5">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full -rotate-90">
                {DATA.sentiment.items.map((item, i) => {
                  const offset = DATA.sentiment.items.slice(0, i).reduce((sum, x) => sum + x.value, 0);
                  const size = (item.value / totalSentiment) * 100;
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
                      strokeDashoffset={(-offset / totalSentiment) * 100}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="font-fontPrimary text-2xl font-bold leading-none text-textPrimary">
                  {DATA.sentiment.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-badgeVerify">{DATA.sentiment.label}</p>
              </div>
            </div>

            <ul className="min-w-44 flex-1 space-y-2.5 text-xs">
              {DATA.sentiment.items.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="w-16 text-textSecondary">{item.label}</span>
                  <span className="font-bold tabular-nums text-textPrimary">{item.value}%</span>
                  <span className={`ml-auto inline-flex items-center gap-0.5 font-semibold ${item.up ? "text-badgeVerify" : "text-danger"}`}>
                    {item.up ? <LuArrowUp aria-hidden="true" className="h-3 w-3" /> : <LuArrowDown aria-hidden="true" className="h-3 w-3" />}
                    {item.delta}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              {DATA.trend.title}
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <div className="flex items-center gap-1 rounded-lg bg-bgSurface p-1">
              {DATA.trend.ranges.map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={r === trendRange}
                  onClick={() => setTrendRange(r)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    r === trendRange ? "bg-actionPrimary text-textOnAction" : "text-textSecondary hover:text-textPrimary"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-36 flex-1 gap-3">
            <div className="flex flex-col justify-between text-[11px] tabular-nums text-textSecondary">
              {DATA.trend.yTicks.map((t) => (
                <span key={t} className="leading-none">{t}%</span>
              ))}
            </div>
            <div className="relative flex-1">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Sentiment trend" className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                  <linearGradient id="social-trend-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#10e56f" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#10e56f" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {DATA.trend.yTicks.map((t) => {
                  const y = 100 - ((t - DATA.trend.min) / (DATA.trend.max - DATA.trend.min)) * 100;
                  return (
                    <line key={t} x1="0" x2="100" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.12" className="text-textSecondary" vectorEffect="non-scaling-stroke" />
                  );
                })}
                <path d={`${trendPath}V100H0Z`} fill="url(#social-trend-fill)" />
                <path d={trendPath} fill="none" stroke="#10e56f" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="absolute right-2 top-3 rounded-lg border border-badgeVerify/40 bg-bgSecondary/90 px-2.5 py-1 text-center shadow-lg backdrop-blur-sm">
                <p className="font-fontPrimary text-sm font-bold leading-none text-textPrimary">{currentTrend.headline}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-badgeVerify">{currentTrend.delta}</p>
              </div>
            </div>
          </div>

          <div className="mt-2 flex justify-between pl-8 text-[10px] text-textSecondary">
            {currentTrend.labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 2: Trending Narratives + Top Social Signals + Top Influencer Sentiment */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card className="flex min-w-0 flex-col p-4">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            Trending Narratives
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>
          <ol className="flex flex-1 flex-col justify-between gap-2.5 text-xs">
            {DATA.narratives.map((item) => {
              const medal = MEDAL_STYLES[item.rank];
              return (
                <li key={item.rank} className="flex items-center gap-2.5">
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${medal || "text-textSecondary"}`}>
                    {item.rank}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium text-textPrimary">{item.title}</span>
                  <LuArrowUp aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-badgeVerify" />
                  <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-textPrimary">
                    <LuFlame aria-hidden="true" className="h-3.5 w-3.5 text-accentOrange" />
                    {item.count}
                  </span>
                </li>
              );
            })}
          </ol>
        </Card>

        <Card className="flex min-w-0 flex-col p-4">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            Top Social Signals (24h)
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>
          <ul className="flex flex-1 flex-col justify-between gap-2.5 text-xs">
            {DATA.signals.map((s) => (
              <li key={s.symbol} className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white" style={{ backgroundColor: s.color }}>
                  <Icon name={s.icon} className="h-3.5 w-3.5" />
                </span>
                <span className="w-12 font-semibold text-textPrimary">{s.symbol}</span>
                <SentimentBadge status={s.status} />
                <span className="ml-auto font-bold tabular-nums text-badgeVerify">{s.change}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 md:col-span-2 xl:col-span-1">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              Top Influencer Sentiment
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <Link href="/intelligence-rankings" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
              View all <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="flex flex-1 flex-col justify-between gap-3 text-xs">
            {DATA.influencers.map((inf) => (
              <li key={inf.name} className="flex items-center gap-3">
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: inf.color }}
                >
                  {inf.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1 font-semibold text-textPrimary">
                    <span className="truncate">{inf.name}</span>
                    <LuBadgeCheck aria-label="Verified" className="h-3.5 w-3.5 shrink-0 text-accentBlue" />
                  </p>
                  <p className="text-[11px] text-textSecondary">{inf.followers}</p>
                </div>
                <SentimentBadge status={inf.status} />
                <span className="w-9 text-right font-bold tabular-nums text-textPrimary">{inf.score}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Row 3: Social Activity + Social Sources Distribution */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              {DATA.activity.title}
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <div className="flex items-center gap-1 rounded-lg bg-bgSurface p-1">
              {DATA.activity.metrics.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={m === activityMetric}
                  onClick={() => setActivityMetric(m)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    m === activityMetric ? "bg-actionPrimary text-textOnAction" : "text-textSecondary hover:text-textPrimary"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-40 flex-1 gap-3">
            <div className="flex flex-col justify-between text-[10px] tabular-nums text-textSecondary">
              {DATA.activity.yTicks.map((t) => (
                <span key={t} className="leading-none">{t}</span>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-1.5 border-b border-borderPrimary pb-1">
              {bars.map((height, idx) => (
                <span
                  key={idx}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-actionPrimary to-accentCyan transition-all"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          <div className="mt-2 flex justify-between pl-9 text-[10px] text-textSecondary">
            {DATA.activity.xLabels.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            {DATA.sources.title}
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="flex flex-1 flex-wrap items-center justify-center gap-5">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full -rotate-90">
                {DATA.sources.items.map((item, i) => {
                  const offset = DATA.sources.items.slice(0, i).reduce((sum, x) => sum + x.value, 0);
                  const size = (item.value / totalSources) * 100;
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
                      strokeDashoffset={(-offset / totalSources) * 100}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="font-fontPrimary text-xl font-bold leading-none text-textPrimary">
                  {DATA.sources.total}
                </p>
                <p className="mt-1 text-[11px] text-textSecondary">{DATA.sources.subtitle}</p>
              </div>
            </div>

            <ul className="min-w-36 flex-1 space-y-2 text-xs">
              {DATA.sources.items.map((item) => (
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

      {/* Row 4: Live Social Intelligence Feed */}
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-accentBlue/15 text-accentCyan">
              <LuRadio aria-hidden="true" className="h-4 w-4" />
            </span>
            Live Social Intelligence Feed
          </h2>
          <Link href="/social-intelligence" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
            View all activity <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[38rem] text-xs text-textPrimary">
            <thead className="border-y border-borderPrimary text-[11px] text-textSecondary">
              <tr>
                <th scope="col" className="py-2 pl-2 text-left font-normal">Time</th>
                <th scope="col" className="py-2 text-center font-normal">Source</th>
                <th scope="col" className="py-2 pl-3 text-left font-normal">Insight</th>
                <th scope="col" className="py-2 text-center font-normal">Sentiment</th>
                <th scope="col" className="py-2 pr-2 text-right font-normal">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderPrimary">
              {DATA.feed.map((row) => {
                const SourceIcon = SOURCE_ICONS[row.source] || FaXTwitter;
                return (
                  <tr key={row.text}>
                    <td className="w-24 whitespace-nowrap py-2.5 pl-2 text-[11px] text-textSecondary">{row.time}</td>
                    <td className="w-14 py-2.5 text-center">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-bgSurface" style={{ color: row.color }}>
                        <SourceIcon aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </td>
                    <td className="py-2.5 pl-3 pr-3 font-medium text-textPrimary">{row.text}</td>
                    <td className="w-24 py-2.5 text-center">
                      <SentimentBadge status={row.sentiment} />
                    </td>
                    <td className="w-28 whitespace-nowrap py-2.5 pr-2 text-right font-semibold tabular-nums text-textPrimary">
                      <span className="inline-flex items-center gap-1">
                        <LuFlame aria-hidden="true" className="h-3.5 w-3.5 text-accentOrange" />
                        {row.engagement}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
