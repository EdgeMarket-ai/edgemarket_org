"use client";

import { useMemo, useState } from "react";
import { LuSearch } from "react-icons/lu";
import Card from "@/components/common/Card";
import Dropdown from "@/components/common/Dropdown";
import Input from "@/components/common/Input";
import {
  DEFAULT_RANKING_PERIOD,
  RANKING_BOARDS,
  RANKING_CATEGORIES,
  RANKING_ENTITIES,
  RANKING_PERIODS,
  RANKING_TABS,
} from "@/constants/intelligenceRankings";
import RankingInfoCards from "./RankingInfoCards";
import RankingTable from "./RankingTable";
import RankingTabs from "./RankingTabs";

const ID_PREFIX = "rankings";

/**
 * Tabbed leaderboards (forecasters, validators, community contributors) with search, category and
 * period filters, followed by the explainer cards for the open tab. Category and period carry over
 * between tabs; the search box is cleared on switch since each tab lists different names.
 */
export default function RankingsBoard() {
  const [tab, setTab] = useState(RANKING_TABS[0].id);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [period, setPeriod] = useState(DEFAULT_RANKING_PERIOD);

  const board = RANKING_BOARDS[tab];

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const { volumeFactor } = RANKING_PERIODS.find((option) => option.value === period) || RANKING_PERIODS[1];
    const countColumns = board.columns.filter((column) => column.format === "count");

    return board.rows
      .filter((row) => !query || RANKING_ENTITIES[row.entity].name.toLowerCase().includes(query))
      .filter((row) => category === "all" || row.categories.includes(category))
      .map((row) => {
        const scaled = { ...row };
        countColumns.forEach(({ key }) => {
          scaled[key] = Math.round(row[key] * volumeFactor);
        });
        return scaled;
      })
      .filter((row) => countColumns.every(({ key, min = 0 }) => row[key] >= min));
  }, [board, search, category, period]);

  const selectTab = (nextTab) => {
    if (nextTab === tab) return;
    setTab(nextTab);
    setSearch("");
  };

  return (
    <div className="space-y-4">
      <Card hover={false} className="space-y-4 sm:p-5">
        <RankingTabs
          tabs={RANKING_TABS}
          value={tab}
          onChange={selectTab}
          idPrefix={ID_PREFIX}
          ariaLabel="Ranking views"
        />

        <div
          id={`${ID_PREFIX}-panel`}
          role="tabpanel"
          aria-labelledby={`${ID_PREFIX}-tab-${tab}`}
          className="space-y-4"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm lg:max-w-md">
              <LuSearch
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-textPlaceholder"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={board.searchPlaceholder}
                aria-label={board.searchPlaceholder}
                className="h-10 pl-10"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 md:flex">
              <Dropdown
                options={RANKING_CATEGORIES}
                value={category}
                onChange={setCategory}
                ariaLabel="Category"
                className="md:w-44"
              />
              <Dropdown
                options={RANKING_PERIODS}
                value={period}
                onChange={setPeriod}
                ariaLabel="Time period"
                align="right"
                className="md:w-40"
              />
            </div>
          </div>

          <RankingTable
            caption={board.caption}
            entityHeader={board.entityHeader}
            columns={board.columns}
            rows={rows}
            emptyLabel={board.emptyLabel}
          />
        </div>
      </Card>

      <RankingInfoCards cards={board.info} onSelectTab={selectTab} />
    </div>
  );
}
