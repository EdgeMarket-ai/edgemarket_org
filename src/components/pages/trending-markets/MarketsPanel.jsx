"use client";

import { useMemo, useState } from "react";
import { LuChevronRight, LuInfo } from "react-icons/lu";
import Sparkline from "@/components/charts/Sparkline";
import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";
import DataTable from "@/components/common/DataTable";
import DeltaValue from "@/components/common/DeltaValue";
import FilterToolbar from "@/components/common/FilterToolbar";
import MarketQuestion from "@/components/common/MarketQuestion";
import TableFooter from "@/components/common/TableFooter";
import {
  CATEGORY_TONES,
  TRENDING_FILTERS,
  TRENDING_MARKETS_ROWS,
  TRENDING_TABLE,
} from "@/constants/trendingMarkets";
import { getPageWindow } from "@/utils/pagination";

const { columns } = TRENDING_TABLE;

/** Conviction at or below this share reads as bearish (red). */
const LOW_CONVICTION = 55;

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
    className: "w-8 pr-2 text-13 text-textPrimary",
    render: (_, index) => index + 1,
  },
  {
    key: "market",
    header: columns.market,
    className: "min-w-56 pr-4",
    render: (row) => (
      <MarketQuestion
        icon={row.icon}
        question={row.question}
        category={row.topic}
        size="sm"
        avatarSize="md"
        avatarVariant="solid"
        showCategory
      />
    ),
  },
  {
    key: "category",
    header: columns.category,
    align: "center",
    className: "px-2",
    render: (row) => (
      <Badge variant={CATEGORY_TONES[row.category] || "blue"} className="px-3 py-1.5 text-xs font-medium">
        {row.category}
      </Badge>
    ),
  },
  {
    key: "activity",
    header: (
      <span className="inline-flex items-center gap-1">
        {columns.activity}
        <LuInfo
          role="img"
          aria-label={TRENDING_TABLE.activityInfo}
          title={TRENDING_TABLE.activityInfo}
          className="h-3 w-3 text-textPlaceholder"
        />
      </span>
    ),
    className: "px-2",
    render: (row) => (
      <div className="flex flex-col">
        <span className="text-13 font-semibold tabular-nums text-textPrimary">{row.activity}</span>
        <DeltaValue value={row.delta} className="text-11" />
      </div>
    ),
  },
  {
    key: "volume",
    header: columns.volume,
    className: "px-2 text-13 tabular-nums text-textPrimary",
  },
  {
    key: "participants",
    header: columns.participants,
    className: "px-2 text-13 tabular-nums text-textPrimary",
  },
  {
    key: "conviction",
    header: columns.conviction,
    className: "px-2 text-13 font-semibold tabular-nums",
    render: (row) => (
      <span className={row.conviction <= LOW_CONVICTION ? "text-danger" : "text-badgeVerify"}>
        {row.conviction}%
      </span>
    ),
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
        className="mx-auto h-8 w-24"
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
    className: "w-8 pl-2",
    render: () => <LuChevronRight className="ml-auto h-4 w-4 text-textSecondary" aria-hidden="true" />,
  },
];

/**
 * Searchable, filterable ranking of the most active prediction markets, with pagination.
 */
export default function MarketsPanel() {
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
      if (query && !`${market.question} ${market.category}`.toLowerCase().includes(query)) return false;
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
    <Card id="markets" hover={false} className="scroll-mt-20" aria-label={TRENDING_TABLE.caption}>
      <FilterToolbar
        inlineFrom="xl"
        search={{
          value: search,
          onChange: updateFilter(setSearch),
          placeholder: TRENDING_FILTERS.searchPlaceholder,
        }}
        filters={[
          { id: "category", options: TRENDING_FILTERS.categories, value: category, onChange: updateFilter(setCategory), ariaLabel: "Category", className: "xl:w-40" },
          { id: "platform", options: TRENDING_FILTERS.platforms, value: platform, onChange: updateFilter(setPlatform), ariaLabel: "Platform", className: "xl:w-40" },
          { id: "window", options: TRENDING_FILTERS.windows, value: windowHours, onChange: setWindowHours, ariaLabel: "Time window", className: "xl:w-24" },
          { id: "sort", options: TRENDING_FILTERS.sorts, value: sort, onChange: updateFilter(setSort), ariaLabel: "Sort markets", className: "xl:w-48" },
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
  );
}
