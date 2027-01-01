"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FaBitcoin } from "react-icons/fa6";
import {
  LuArrowRight,
  LuCalendar,
  LuClock,
  LuEqual,
  LuFileText,
  LuInfo,
  LuLayers,
  LuTrendingDown,
  LuTrendingUp,
} from "react-icons/lu";
import Card from "@/components/common/Card";
import Dropdown from "@/components/common/Dropdown";
import { AI_REPORTS_DATA as DATA } from "@/constants/aiInsights";
import { Icon } from "./icons";

const CATEGORY_OPTIONS = [
  { value: "all", label: "All Categories" },
  { value: "Market", label: "Market" },
  { value: "Sector", label: "Sector" },
  { value: "On-Chain", label: "On-Chain" },
  { value: "Macro", label: "Macro" },
];

const MARKET_OPTIONS = [
  { value: "all", label: "All Markets" },
  { value: "BTC", label: "BTC" },
  { value: "ETH", label: "ETH" },
  { value: "AI & Data", label: "AI & Data" },
  { value: "Multi", label: "Multi" },
  { value: "Macro", label: "Macro" },
];

const SENTIMENT_OPTIONS = [
  { value: "all", label: "All Sentiment" },
  { value: "Bullish", label: "Bullish" },
  { value: "Neutral", label: "Neutral" },
];

function SentimentBadge({ status }) {
  const isBullish = status === "Bullish";
  return (
    <span
      className={`inline-block w-20 rounded-md border py-0.5 text-center text-[11px] font-semibold ${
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
 * AI Reports tab view for /ai-insights matching the client reference layout.
 */
export default function AiReportsSection() {
  const [catFilter, setCatFilter] = useState("all");
  const [marketFilter, setMarketFilter] = useState("all");
  const [sentimentFilter, setSentimentFilter] = useState("all");

  const filteredReports = useMemo(
    () =>
      DATA.recent.filter((r) => {
        if (catFilter !== "all" && r.category !== catFilter) return false;
        if (marketFilter !== "all" && r.market !== marketFilter) return false;
        if (sentimentFilter !== "all" && r.sentiment !== sentimentFilter) return false;
        return true;
      }),
    [catFilter, marketFilter, sentimentFilter],
  );

  const featuredLine = DATA.featured.points
    .map((v, i) => `${i ? "L" : "M"}${(i * 100) / (DATA.featured.points.length - 1)} ${100 - v}`)
    .join("");

  return (
    <div className="space-y-4">
      {/* Row 1: Featured Report + Report Highlights */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card variant="neon" tone="blue" hover={false} className="relative flex flex-col justify-between overflow-hidden p-5 lg:col-span-6">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-30">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="featured-report-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f59e0b" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${featuredLine}V100H0Z`} fill="url(#featured-report-grad)" />
              <path d={featuredLine} fill="none" stroke="#38bdf8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          <div className="relative flex items-start justify-between gap-4">
            <span className="inline-block rounded-md bg-actionPrimary px-2.5 py-1 text-[11px] font-bold text-textOnAction">
              {DATA.featured.badge}
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-accentGold/40 bg-accentGold/15 text-[#f7931a] shadow-[0_0_24px_rgba(245,158,11,0.35)]">
              <FaBitcoin aria-hidden="true" className="h-8 w-8" />
            </span>
          </div>

          <div className="relative mt-4">
            <h2 className="font-fontPrimary text-xl font-bold text-textPrimary sm:text-2xl">
              {DATA.featured.title}
            </h2>
            <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-textSecondary">
              {DATA.featured.description}
            </p>
          </div>

          <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-borderPrimary/70 pt-3">
            <div className="flex flex-wrap items-center gap-4 text-[11px] text-textSecondary">
              <span className="inline-flex items-center gap-1.5">
                <LuCalendar aria-hidden="true" className="h-3.5 w-3.5" />
                {DATA.featured.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuLayers aria-hidden="true" className="h-3.5 w-3.5" />
                {DATA.featured.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuClock aria-hidden="true" className="h-3.5 w-3.5" />
                {DATA.featured.readTime}
              </span>
            </div>

            <Link
              href="#recent-ai-reports"
              className="edge-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold"
            >
              {DATA.featured.ctaLabel}
              <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-6">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            Report Highlights
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <ul className="flex flex-1 flex-col justify-between gap-3">
            {DATA.highlights.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-borderPrimary bg-bgSurface/60 p-3"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.type === "bull" && <LuTrendingUp aria-hidden="true" className="h-5 w-5" />}
                  {item.type === "base" && <LuEqual aria-hidden="true" className="h-5 w-5" />}
                  {item.type === "bear" && <LuTrendingDown aria-hidden="true" className="h-5 w-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-textPrimary">{item.label}</p>
                  <p className="text-[11px] text-textSecondary">{item.text}</p>
                </div>
                <span
                  className="shrink-0 rounded-md border px-2.5 py-1 text-[11px] font-semibold"
                  style={{
                    borderColor: `${item.color}66`,
                    backgroundColor: `${item.color}1a`,
                    color: item.type === "base" ? "var(--text-secondary)" : item.color,
                  }}
                >
                  {item.prob}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Row 2: Report Categories + Latest Reports */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            Report Categories
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3">
            {DATA.categories.map((cat) => (
              <Card
                key={cat.name}
                variant="neon"
                tone={cat.tone}
                size="sm"
                className="flex flex-col items-center justify-center text-center"
              >
                <span
                  className="grid h-9 w-9 place-items-center rounded-xl"
                  style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                >
                  <Icon name={cat.icon} className="h-5 w-5" />
                </span>
                <p className="mt-2 text-xs font-bold text-textPrimary">{cat.name}</p>
                <p className="mt-0.5 text-[11px] text-textSecondary">{cat.count}</p>
              </Card>
            ))}
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              Latest Reports
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <Link href="#recent-ai-reports" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
              View all <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ul className="flex flex-1 flex-col justify-between gap-3">
            {DATA.latest.map((rep) => (
              <li key={rep.title}>
                <Card variant="neon" tone={rep.tone} size="sm" className="flex items-center gap-3.5">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                    style={{ backgroundColor: `${rep.color}20`, color: rep.color }}
                  >
                    <Icon name={rep.icon} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-xs font-bold text-textPrimary sm:text-sm">{rep.title}</h3>
                    <p className="truncate text-[11px] text-textSecondary">{rep.description}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[10px] text-textSecondary">
                      <span className="inline-flex items-center gap-1">
                        <LuCalendar aria-hidden="true" className="h-3 w-3" />
                        {rep.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <LuLayers aria-hidden="true" className="h-3 w-3" />
                        {rep.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <LuClock aria-hidden="true" className="h-3 w-3" />
                        {rep.readTime}
                      </span>
                    </div>
                  </div>
                  <SentimentBadge status={rep.sentiment} />
                </Card>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Row 3: Recent AI Reports */}
      <Card id="recent-ai-reports" className="scroll-mt-20 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-accentBlue/15 text-accentCyan">
              <LuFileText aria-hidden="true" className="h-4 w-4" />
            </span>
            Recent AI Reports
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <Dropdown options={CATEGORY_OPTIONS} value={catFilter} onChange={setCatFilter} ariaLabel="Category filter" className="w-36" />
            <Dropdown options={MARKET_OPTIONS} value={marketFilter} onChange={setMarketFilter} ariaLabel="Market filter" className="w-32" />
            <Dropdown options={SENTIMENT_OPTIONS} value={sentimentFilter} onChange={setSentimentFilter} ariaLabel="Sentiment filter" align="right" className="w-36" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem] text-xs text-textPrimary">
            <thead className="border-y border-borderPrimary text-[11px] text-textSecondary">
              <tr>
                <th scope="col" className="py-2 pl-2 text-left font-normal">#</th>
                <th scope="col" className="py-2 pr-3 text-left font-normal">Report Title</th>
                <th scope="col" className="py-2 pr-3 text-left font-normal">Category</th>
                <th scope="col" className="py-2 pr-3 text-center font-normal">Sentiment</th>
                <th scope="col" className="py-2 pr-3 text-left font-normal">Published</th>
                <th scope="col" className="py-2 pr-3 text-left font-normal">Read Time</th>
                <th scope="col" className="py-2 pr-2 text-right font-normal">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderPrimary">
              {filteredReports.map((row) => (
                <tr key={row.rank}>
                  <td className="w-8 py-2.5 pl-2 text-textSecondary">{row.rank}</td>
                  <td className="py-2.5 pr-3 font-semibold text-textPrimary">{row.title}</td>
                  <td className="py-2.5 pr-3">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-textSecondary">
                      <span style={{ color: row.color }}>
                        <Icon name={row.icon} className="h-3.5 w-3.5" />
                      </span>
                      {row.category}
                    </span>
                  </td>
                  <td className="py-2.5 pr-3 text-center">
                    <SentimentBadge status={row.sentiment} />
                  </td>
                  <td className="whitespace-nowrap py-2.5 pr-3 text-textSecondary">{row.published}</td>
                  <td className="whitespace-nowrap py-2.5 pr-3 text-textSecondary">{row.readTime}</td>
                  <td className="py-2.5 pr-2 text-right">
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-accentBlue/40 bg-accentBlue/15 px-3 py-1 text-[11px] font-semibold text-accentCyan transition-colors hover:bg-actionPrimary hover:text-textOnAction"
                    >
                      Read <LuArrowRight aria-hidden="true" className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-xs text-textSecondary">
                    No reports match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
