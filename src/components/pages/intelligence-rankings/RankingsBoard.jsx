"use client";

import { useMemo, useState } from "react";
import { LuListFilter, LuSearch } from "react-icons/lu";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import Dropdown from "@/components/common/Dropdown";
import Input from "@/components/common/Input";
import TableFooter from "@/components/common/TableFooter";
import {
  DEFAULT_RANKING_PERIOD,
  RANKING_BOARDS,
  RANKING_CATEGORIES,
  RANKING_ENTITIES,
  RANKING_PERIODS,
  RANKING_PLATFORMS,
  RANKING_TABS,
} from "@/constants/intelligenceRankings";
import RankingTable from "./RankingTable";
import RankingTabs from "./RankingTabs";

const ID_PREFIX = "rankings";

/**
 * Tabbed leaderboards with search, category/platform/period filters and pagination.
 */
export default function RankingsBoard({ activeTab, onTabChange }) {
  const [internalTab, setInternalTab] = useState(RANKING_TABS[0].id);
  const tab = activeTab ?? internalTab;
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [period, setPeriod] = useState(DEFAULT_RANKING_PERIOD);
  const [page, setPage] = useState(1);

  const board = RANKING_BOARDS[tab];
  const filtersActive = search.trim() !== "" || category !== "all" || platform !== "all";

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const { volumeFactor } = RANKING_PERIODS.find((option) => option.value === period) || RANKING_PERIODS[1];
    const countColumns = board.columns.filter((column) => column.format === "count");

    return board.rows
      .filter((row) => !query || RANKING_ENTITIES[row.entity].name.toLowerCase().includes(query))
      .filter((row) => category === "all" || row.category === category)
      .filter((row) => platform === "all" || row.platform === platform)
      .map((row) => {
        const scaled = { ...row };
        countColumns.forEach(({ key }) => {
          scaled[key] = Math.round(row[key] * volumeFactor);
        });
        return scaled;
      })
      .filter((row) => countColumns.every(({ key, min = 0 }) => row[key] >= min));
  }, [board, search, category, platform, period]);

  const selectTab = (nextTab) => {
    if (nextTab === tab) return;
    if (onTabChange) {
      onTabChange(nextTab);
    } else {
      setInternalTab(nextTab);
    }
    setSearch("");
    setPage(1);
  };

  const total = filtersActive ? rows.length : board.totalCount;
  const totalPages = filtersActive ? Math.max(1, Math.ceil(rows.length / 10)) : board.totalPages;

  return (
    <div className="space-y-4">
      <RankingTabs
        tabs={RANKING_TABS}
        value={tab}
        onChange={selectTab}
        idPrefix={ID_PREFIX}
        ariaLabel="Ranking views"
      />

      <Card hover={false} className="space-y-4 p-3 sm:p-4">
        <div
          id={`${ID_PREFIX}-panel`}
          role="tabpanel"
          aria-labelledby={`${ID_PREFIX}-tab-${tab}`}
          className="space-y-4"
        >
          <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-sm">
              <LuSearch
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-textPlaceholder"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder={board.searchPlaceholder}
                aria-label={board.searchPlaceholder}
                className="h-10 pl-10"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:flex">
              <Dropdown
                options={RANKING_CATEGORIES}
                value={category}
                onChange={(v) => {
                  setCategory(v);
                  setPage(1);
                }}
                ariaLabel="Category"
                className="xl:w-40"
              />
              <Dropdown
                options={RANKING_PLATFORMS}
                value={platform}
                onChange={(v) => {
                  setPlatform(v);
                  setPage(1);
                }}
                ariaLabel="Platform"
                className="xl:w-40"
              />
              <Dropdown
                options={RANKING_PERIODS}
                value={period}
                onChange={setPeriod}
                ariaLabel="Time period"
                align="right"
                className="xl:w-40"
              />
              <Button variant="secondary" size="md" className="h-10 shrink-0">
                <LuListFilter className="h-4 w-4" aria-hidden="true" />
                <span>Filters</span>
              </Button>
            </div>
          </div>

          <RankingTable
            caption={board.caption}
            entityHeader={board.entityHeader}
            columns={board.columns}
            rows={rows}
            emptyLabel={board.emptyLabel}
          />

          <TableFooter
            start={rows.length ? 1 : 0}
            end={rows.length}
            total={total}
            noun="contributors"
            nounSingular="contributor"
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </Card>
    </div>
  );
}
