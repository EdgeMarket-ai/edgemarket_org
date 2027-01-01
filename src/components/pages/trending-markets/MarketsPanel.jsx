"use client";

import { useMemo, useState } from "react";
import { LuBox, LuChevronRight, LuGlobe, LuMonitor } from "react-icons/lu";
import Sparkline from "@/components/charts/Sparkline";
import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";
import DataTable from "@/components/common/DataTable";
import FilterToolbar from "@/components/common/FilterToolbar";
import MarketQuestion from "@/components/common/MarketQuestion";
import TableFooter from "@/components/common/TableFooter";
import {
  CATEGORY_TONES,
  PLATFORM_TONES,
  TRENDING_FILTERS,
  TRENDING_MARKETS_ROWS,
  TRENDING_SOURCE_PILLS,
  TRENDING_TABLE,
  TRENDING_TABS,
} from "@/constants/trendingMarkets";
import { getPageWindow } from "@/utils/pagination";

const { columns } = TRENDING_TABLE;

/** Conviction at or below this share reads as bearish (red). */
const LOW_CONVICTION = 55;

const SOURCE_ICONS = {
  monitor: LuMonitor,
  box: LuBox,
  globe: LuGlobe,
};

const SORTERS = {
  activity: (a, b) => b.activityValue - a.activityValue,
  volume: (a, b) => b.volumeValue - a.volumeValue,
  participants: (a, b) => b.participantsValue - a.participantsValue,
  conviction: (a, b) => b.conviction - a.conviction,
  ending: (a, b) => a.endsInDays - b.endsInDays,
};

const tableColumns = [
  {
    key: "rank",
    header: columns.rank,
    className: "w-8 pr-2 text-13 text-textSecondary",
    render: (_, index) => index + 1,
  },
  {
    key: "market",
    header: columns.market,
    className: "min-w-56 pr-3",
    render: (row) => (
      <MarketQuestion
        icon={row.icon}
        question={row.question}
        size="sm"
        avatarSize="md"
        avatarVariant="solid"
      />
    ),
  },
  {
    key: "platform",
    header: columns.platform,
    align: "center",
    className: "px-2 whitespace-nowrap",
    render: (row) => (
      <Badge variant={PLATFORM_TONES[row.platform] || "blue"} className="px-2.5 py-1 text-[11px] font-medium">
        {row.platform}
      </Badge>
    ),
  },
  {
    key: "category",
    header: columns.category,
    align: "center",
    className: "px-2 whitespace-nowrap",
    render: (row) => (
      <Badge variant={CATEGORY_TONES[row.category] || "blue"} className="px-2.5 py-1 text-[11px] font-medium">
        {row.category}
      </Badge>
    ),
  },
  {
    key: "conviction",
    header: columns.conviction,
    className: "px-2 whitespace-nowrap",
    render: (row) => {
      const isLow = row.conviction <= LOW_CONVICTION;
      return (
        <div className="flex items-center gap-2">
          <span className={`w-8 text-13 font-semibold tabular-nums ${isLow ? "text-danger" : "text-badgeVerify"}`}>
            {row.conviction}%
          </span>
          <span className="h-1.5 w-12 overflow-hidden rounded-full bg-bgSurface">
            <span
              className={`block h-full rounded-full ${isLow ? "bg-danger" : "bg-badgeVerify"}`}
              style={{ width: `${row.conviction}%` }}
            />
          </span>
        </div>
      );
    },
  },
  {
    key: "activity",
    header: columns.activity,
    align: "right",
    className: "px-2 text-13 font-semibold tabular-nums text-textPrimary",
  },
  {
    key: "volume",
    header: columns.volume,
    align: "right",
    className: "px-2 text-13 tabular-nums text-textPrimary",
  },
  {
    key: "participants",
    header: columns.participants,
    align: "right",
    className: "px-2 text-13 tabular-nums text-textPrimary",
  },
  {
    key: "trend",
    header: columns.trend,
    align: "center",
    className: "px-2",
    render: (row) => (
      <Sparkline
        data={row.sparkline}
        tone={row.trendTone}
        showArea={false}
        glow
        showPeakDots
        className="mx-auto h-7 w-20"
      />
    ),
  },
  {
    key: "endsIn",
    header: columns.endsIn,
    align: "right",
    className: "whitespace-nowrap pl-2 text-13 text-textPrimary",
  },
  {
    key: "open",
    header: <span className="sr-only">Open</span>,
    align: "right",
    className: "w-6 pl-1",
    render: () => <LuChevronRight className="ml-auto h-4 w-4 text-textSecondary" aria-hidden="true" />,
  },
];

/**
 * Section tabs + Source filter pills + Searchable/filterable Trending Markets table.
 */
export default function MarketsPanel() {
  const [activeTab, setActiveTab] = useState(TRENDING_TABS[0].id);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [windowHours, setWindowHours] = useState(TRENDING_FILTERS.defaultWindow);
  const [sort, setSort] = useState("activity");
  const [page, setPage] = useState(1);

  const filtersActive = search.trim() !== "" || category !== "all" || platform !== "all";

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return TRENDING_MARKETS_ROWS.filter((market) => {
      if (query && !`${market.question} ${market.category} ${market.platform}`.toLowerCase().includes(query)) return false;
      if (category !== "all" && market.category !== category) return false;
      if (platform !== "all" && market.platform !== platform) return false;
      return true;
    }).sort(SORTERS[sort]);
  }, [search, category, platform, sort]);

  const total = filtersActive ? rows.length : TRENDING_TABLE.totalMarkets;
  const { totalPages, currentPage, start, end } = getPageWindow(total, page, TRENDING_TABLE.pageSize);

  const updateFilter = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="space-y-3">
      {/* Section tabs + Source quick-filter pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderPrimary pb-2.5">
        <nav aria-label="Trending markets sections" className="flex flex-wrap items-center gap-4">
          {TRENDING_TABS.map((tab) => (
            <a
              key={tab.id}
              href={tab.href}
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 pb-1 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === tab.id
                  ? "border-accentCyan text-textPrimary"
                  : "border-transparent text-textSecondary hover:text-textPrimary"
              }`}
            >
              {tab.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by source">
          {TRENDING_SOURCE_PILLS.map((pill) => {
            const active = platform === pill.value;
            const Icon = SOURCE_ICONS[pill.icon];
            return (
              <button
                key={pill.value}
                type="button"
                aria-pressed={active}
                onClick={() => updateFilter(setPlatform)(pill.value)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-actionPrimary bg-actionPrimary text-textOnAction"
                    : "border-borderPrimary bg-bgSecondary text-textSecondary hover:border-borderInput hover:text-textPrimary"
                }`}
              >
                {Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5" />}
                {pill.value === "GatePredict" && (
                  <span aria-hidden="true" className="grid h-3.5 w-3.5 place-items-center rounded-full bg-accentPurple/25 text-[9px] font-bold text-accentPurple">
                    G
                  </span>
                )}
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      <Card id="markets" hover={false} className="scroll-mt-20" aria-label={TRENDING_TABLE.caption}>
        <FilterToolbar
          inlineFrom="xl"
          search={{
            value: search,
            onChange: updateFilter(setSearch),
            placeholder: TRENDING_FILTERS.searchPlaceholder,
          }}
          filters={[
            { id: "category", options: TRENDING_FILTERS.categories, value: category, onChange: updateFilter(setCategory), ariaLabel: "Category", className: "xl:w-36" },
            { id: "platform", options: TRENDING_FILTERS.platforms, value: platform, onChange: updateFilter(setPlatform), ariaLabel: "Platform", className: "xl:w-40" },
            { id: "window", options: TRENDING_FILTERS.windows, value: windowHours, onChange: setWindowHours, ariaLabel: "Time window", className: "xl:w-20" },
            { id: "sort", options: TRENDING_FILTERS.sorts, value: sort, onChange: updateFilter(setSort), ariaLabel: "Sort markets", className: "xl:w-36" },
          ]}
        />

        <div className="mt-4">
          {rows.length > 0 ? (
            <DataTable
              columns={tableColumns}
              rows={rows}
              caption={TRENDING_TABLE.caption}
              minWidthClass="min-w-5xl"
            />
          ) : (
            <p className="py-10 text-center text-13 text-textSecondary">{TRENDING_TABLE.emptyLabel}</p>
          )}
        </div>

        <TableFooter
          start={start}
          end={end}
          total={total}
          noun="markets"
          nounSingular="market"
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </Card>
    </div>
  );
}
