"use client";

import { useMemo, useState } from "react";
import { LuArrowRight, LuChevronRight, LuSearch } from "react-icons/lu";
import Sparkline from "@/components/charts/Sparkline";
import SplitBar from "@/components/charts/SplitBar";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import DataTable from "@/components/common/DataTable";
import DeltaValue from "@/components/common/DeltaValue";
import Input from "@/components/common/Input";
import Pagination from "@/components/common/Pagination";
import Select from "@/components/common/Select";
import {
  MARKET_FILTERS,
  MARKETS_TABLE,
  PREDICTION_MARKETS,
} from "@/constants/predictionIntelligence";
import ConvictionBadge from "./ConvictionBadge";
import MarketQuestion from "./MarketQuestion";

const { columns } = MARKETS_TABLE;

const SORTERS = {
  volume: (a, b) => b.volumeValue - a.volumeValue,
  yes: (a, b) => b.yes - a.yes,
  conviction: (a, b) => b.convictionScore - a.convictionScore,
  ending: (a, b) => a.endsInDays - b.endsInDays,
};

const tableColumns = [
  {
    key: "market",
    header: columns.market,
    className: "min-w-56 pr-4",
    render: (row) => <MarketQuestion icon={row.icon} question={row.question} category={row.category} />,
  },
  {
    key: "yes",
    header: columns.yes,
    className: "w-14 pr-2",
    render: (row) => (
      <div className="flex flex-col">
        <span className="text-13 font-semibold tabular-nums text-badgeVerify">{row.yes}%</span>
        <DeltaValue value={row.yesDelta} trend="up" className="text-11" />
      </div>
    ),
  },
  {
    key: "split",
    header: <span className="sr-only">Yes vs No</span>,
    className: "w-28 px-2",
    render: (row) => (
      <SplitBar value={row.yes} label={`Yes ${row.yes}%, No ${100 - row.yes}%`} />
    ),
  },
  {
    key: "no",
    header: columns.no,
    align: "right",
    className: "w-14 pr-4 pl-2",
    render: (row) => (
      <div className="flex flex-col items-end">
        <span className="text-13 font-semibold tabular-nums text-danger">{100 - row.yes}%</span>
        <DeltaValue value={row.noDelta} trend="down" tone="danger" className="text-11" />
      </div>
    ),
  },
  {
    key: "conviction",
    header: columns.conviction,
    align: "center",
    className: "px-2",
    render: (row) => <ConvictionBadge level={row.conviction} score={row.convictionScore} />,
  },
  {
    key: "volume",
    header: columns.volume,
    align: "right",
    className: "px-2 text-13 font-semibold tabular-nums text-textPrimary",
  },
  {
    key: "change",
    header: columns.change,
    align: "center",
    className: "px-2",
    render: (row) => (
      <Sparkline data={row.sparkline} tone={row.trendTone} showArea={false} className="mx-auto h-8 w-24" />
    ),
  },
  {
    key: "endsIn",
    header: columns.endsIn,
    align: "right",
    className: "whitespace-nowrap pl-2 text-textPrimary",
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
 * Searchable, filterable prediction markets table with pagination.
 */
export default function MarketsPanel() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [timeframe, setTimeframe] = useState("all");
  const [sort, setSort] = useState("volume");
  const [page, setPage] = useState(1);

  const filtersActive = search.trim() !== "" || category !== "all" || timeframe !== "all";

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PREDICTION_MARKETS.filter((market) => {
      if (query && !`${market.question} ${market.category}`.toLowerCase().includes(query)) return false;
      if (category !== "all" && market.category !== category) return false;
      if (timeframe !== "all" && market.endsInDays > Number(timeframe)) return false;
      return true;
    }).sort(SORTERS[sort]);
  }, [search, category, timeframe, sort]);

  const total = filtersActive ? rows.length : MARKETS_TABLE.totalMarkets;
  const totalPages = Math.max(1, Math.ceil(total / MARKETS_TABLE.pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = total === 0 ? 0 : (currentPage - 1) * MARKETS_TABLE.pageSize + 1;
  const end = Math.min(currentPage * MARKETS_TABLE.pageSize, total);

  const updateFilter = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  return (
    <Card id="markets" hover={false} className="scroll-mt-20" aria-label={MARKETS_TABLE.caption}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <LuSearch
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-textPlaceholder"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={search}
            onChange={(event) => updateFilter(setSearch)(event.target.value)}
            placeholder={MARKET_FILTERS.searchPlaceholder}
            aria-label={MARKET_FILTERS.searchPlaceholder}
            className="h-10 pl-9"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:w-auto">
          <Select
            options={MARKET_FILTERS.categories}
            value={category}
            onChange={updateFilter(setCategory)}
            ariaLabel="Category"
            className="lg:w-40"
          />
          <Select
            options={MARKET_FILTERS.timeframes}
            value={timeframe}
            onChange={updateFilter(setTimeframe)}
            ariaLabel="Timeframe"
            className="lg:w-44"
          />
          <Select
            options={MARKET_FILTERS.sorts}
            value={sort}
            onChange={updateFilter(setSort)}
            ariaLabel="Sort markets"
            className="lg:w-48"
          />
        </div>
      </div>

      <div className="mt-4">
        {rows.length > 0 ? (
          <DataTable
            columns={tableColumns}
            rows={rows}
            caption={MARKETS_TABLE.caption}
            minWidthClass="min-w-4xl"
          />
        ) : (
          <p className="py-10 text-center text-13 text-textSecondary">{MARKETS_TABLE.emptyLabel}</p>
        )}
      </div>

      <div className="mt-4 flex flex-col items-center gap-3 border-t border-borderPrimary pt-4 md:flex-row md:justify-between">
        <p className="text-xs text-textSecondary">
          Showing {start} to {end} of {total.toLocaleString("en-US")} {total === 1 ? "market" : "markets"}
        </p>
        <Button variant="secondary" size="sm" href={MARKETS_TABLE.viewAllHref} className="text-accentBlue">
          <span>{MARKETS_TABLE.viewAllLabel}</span>
          <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
        <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
      </div>
    </Card>
  );
}
