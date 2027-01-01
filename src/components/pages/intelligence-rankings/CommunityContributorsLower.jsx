"use client";

import { useState } from "react";
import { LuCheck, LuCircleDot, LuEye, LuInfo, LuLayers, LuOrbit, LuSparkle, LuTriangle, LuUsers } from "react-icons/lu";
import Card from "@/components/common/Card";
import CtaBanner from "@/components/common/CtaBanner";
import {
  COMMUNITY_CONTRIBUTION_ACTIVITY as ACTIVITY,
  COMMUNITY_CTA,
  COMMUNITY_INSIGHTS,
  CONTRIBUTION_TYPES as TYPES,
  CONTRIBUTIONS_BY_CATEGORY as CATEGORIES,
  HOW_COMMUNITY_RANKINGS_WORK,
} from "@/constants/intelligenceRankings";

const CATEGORY_ICONS = {
  triangle: LuTriangle,
  orbit: LuOrbit,
  circleDot: LuCircleDot,
  layers: LuLayers,
  eye: LuEye,
  sparkle: LuSparkle,
};

function toPoints(values, min, max) {
  return values.map((v, i) => ({
    x: (i * 100) / (values.length - 1),
    y: 100 - ((v - min) / (max - min)) * 100,
  }));
}

/**
 * Community Contributors lower dashboard: 3-column charts, Community Insights / How Community Rankings Work, and CTA.
 */
export default function CommunityContributorsLower() {
  const [range, setRange] = useState(ACTIVITY.defaultRange);
  const current = ACTIVITY.data[range] || ACTIVITY.data[ACTIVITY.defaultRange];
  const points = toPoints(current.values, ACTIVITY.min, ACTIVITY.max);
  const linePath = points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");
  const totalTypes = TYPES.items.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Contribution Activity (30D) */}
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-1.5 text-sm font-bold text-textPrimary sm:text-base">
              {ACTIVITY.title}
              <LuInfo aria-hidden="true" title={ACTIVITY.infoLabel} className="h-3.5 w-3.5 shrink-0 text-textSecondary" />
            </h2>
            <div className="flex items-center gap-1 rounded-lg bg-bgSurface p-1">
              {ACTIVITY.ranges.map((r) => (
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

          <div className="flex min-h-40 flex-1 gap-2.5">
            <div className="flex flex-col justify-between text-[10px] tabular-nums text-textSecondary">
              {ACTIVITY.yTicks.map((t) => (
                <span key={t} className="leading-none">{t}K</span>
              ))}
            </div>

            <div className="relative flex-1">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                role="img"
                aria-label="Contribution activity over time"
                className="absolute inset-0 h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="community-activity-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#10e56f" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#10e56f" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {ACTIVITY.yTicks.map((t) => {
                  const y = 100 - ((t - ACTIVITY.min) / (ACTIVITY.max - ACTIVITY.min)) * 100;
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
                <path d={`${linePath}V100H0Z`} fill="url(#community-activity-fill)" />
                <path d={linePath} fill="none" stroke="#10e56f" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
              </svg>

              <div className="absolute right-2 bottom-4 rounded-lg border border-badgeVerify/40 bg-bgSecondary/90 px-2.5 py-1 text-center shadow-lg backdrop-blur-sm">
                <p className="font-fontPrimary text-sm font-bold leading-none text-textPrimary">{current.headline}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-badgeVerify">{current.delta}</p>
              </div>
            </div>
          </div>

          <div className="mt-2 flex justify-between pl-7 text-[10px] text-textSecondary">
            {current.labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </Card>

        {/* Contributions by Category */}
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-4">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-textPrimary sm:text-base">
            {CATEGORIES.title}
            <LuInfo aria-hidden="true" title={CATEGORIES.infoLabel} className="h-3.5 w-3.5 shrink-0 text-textSecondary" />
          </h2>

          <ul className="flex flex-1 flex-col justify-between gap-2.5">
            {CATEGORIES.rows.map((row) => {
              const Icon = CATEGORY_ICONS[row.icon] || LuOrbit;
              return (
                <li key={row.id} className="flex items-center gap-2.5 text-xs">
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full"
                    style={{ backgroundColor: `${row.color}24`, color: row.color }}
                  >
                    <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  <span className="w-20 shrink-0 truncate font-medium text-textPrimary">{row.label}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-bgSurface">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-badgeVerify to-accentCyan"
                      style={{ width: `${Math.min(100, row.share * 3.5)}%` }}
                    />
                  </span>
                  <span className="w-9 shrink-0 text-right font-semibold tabular-nums text-textPrimary">
                    {row.share}%
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* Contribution Types Donut */}
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-4">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-textPrimary sm:text-base">
            {TYPES.title}
            <LuInfo aria-hidden="true" title={TYPES.infoLabel} className="h-3.5 w-3.5 shrink-0 text-textSecondary" />
          </h2>

          <div className="flex flex-1 flex-wrap items-center justify-center gap-4">
            <div className="relative h-32 w-32 shrink-0">
              <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full -rotate-90">
                {TYPES.items.map((item, i) => {
                  const offset = TYPES.items.slice(0, i).reduce((sum, x) => sum + x.value, 0);
                  const size = (item.value / totalTypes) * 100;
                  return (
                    <circle
                      key={item.label}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      strokeWidth="12"
                      pathLength="100"
                      stroke={item.color}
                      strokeDasharray={`${size} ${100 - size}`}
                      strokeDashoffset={(-offset / totalTypes) * 100}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="font-fontPrimary text-xl font-bold leading-none text-textPrimary">
                  {TYPES.total}
                </p>
                <p className="mt-1 text-[11px] text-textSecondary">{TYPES.subtitle}</p>
              </div>
            </div>

            <ul className="min-w-40 flex-1 space-y-2 text-[11px] text-textPrimary">
              {TYPES.items.map((item) => (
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

      {/* Community Insights + How Community Rankings Work */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card variant="neon" tone="purple" hover={false} className="p-4 sm:p-5">
          <h2 className="flex items-center gap-2.5 font-fontPrimary text-base font-bold text-textPrimary sm:text-lg">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accentPurple/20 text-accentPurple">
              <LuUsers aria-hidden="true" className="h-4.5 w-4.5" />
            </span>
            {COMMUNITY_INSIGHTS.title}
          </h2>

          <ul className="mt-4 space-y-2.5">
            {COMMUNITY_INSIGHTS.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-xs text-textPrimary sm:text-13">
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accentCyan/20 text-accentCyan">
                  <LuCheck aria-hidden="true" className="h-3 w-3" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card hover={false} className="p-4 sm:p-5">
          <h2 className="flex items-center gap-2.5 font-fontPrimary text-base font-bold text-textPrimary sm:text-lg">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accentBlue/20 text-accentBlue">
              <LuLayers aria-hidden="true" className="h-4.5 w-4.5" />
            </span>
            {HOW_COMMUNITY_RANKINGS_WORK.title}
            <LuInfo aria-hidden="true" title={HOW_COMMUNITY_RANKINGS_WORK.infoLabel} className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <ul className="mt-4 space-y-2.5">
            {HOW_COMMUNITY_RANKINGS_WORK.points.map((point) => (
              <li key={point.label} className="flex items-start gap-2.5 text-xs text-textSecondary sm:text-13">
                <LuCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accentCyan" />
                <span>
                  <strong className="font-semibold text-textPrimary">{point.label}:</strong> {point.text}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Explore Community Performance CTA */}
      <CtaBanner {...COMMUNITY_CTA} />
    </div>
  );
}
