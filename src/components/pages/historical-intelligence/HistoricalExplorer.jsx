"use client";

import { useMemo, useState } from "react";
import { LuSearch } from "react-icons/lu";
import Dropdown from "@/components/common/Dropdown";
import Input from "@/components/common/Input";
import {
  HISTORICAL_AS_OF,
  HISTORICAL_FEATURED_TOPIC,
  HISTORICAL_FILTERS,
  HISTORICAL_RECORD_TYPES,
  HISTORICAL_RECORDS,
  HISTORICAL_RECORDS_TABLE,
  HISTORICAL_TIMELINES,
  HISTORICAL_TOPICS,
} from "@/constants/historicalIntelligence";
import { daysBetween } from "@/utils/dates";
import HistoricalRecordsTable from "./HistoricalRecordsTable";
import IntelligenceTimeline from "./IntelligenceTimeline";

/**
 * Search + topic / intelligence type / period filters over the historical record set.
 * The topic also picks which milestone timeline is shown ("All topics" shows the featured one);
 * every filter applies to the records table.
 */
export default function HistoricalExplorer() {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("all");
  const [type, setType] = useState("all");
  const [period, setPeriod] = useState(HISTORICAL_FILTERS.defaultPeriod);

  const timeline = HISTORICAL_TIMELINES[topic === "all" ? HISTORICAL_FEATURED_TOPIC : topic];

  const records = useMemo(() => {
    const query = search.trim().toLowerCase();
    const { days } = HISTORICAL_FILTERS.periods.find((option) => option.value === period) || {};

    return HISTORICAL_RECORDS.filter((record) => {
      if (topic !== "all" && record.topic !== topic) return false;
      if (type !== "all" && record.type !== type) return false;
      if (days != null && daysBetween(record.date, HISTORICAL_AS_OF) > days) return false;
      if (!query) return true;
      const text = `${HISTORICAL_TOPICS[record.topic].label} ${HISTORICAL_RECORD_TYPES[record.type].label} ${record.result}`;
      return text.toLowerCase().includes(query);
    });
  }, [search, topic, type, period]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="relative w-full xl:max-w-sm xl:flex-1">
          <LuSearch
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-textPlaceholder"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={HISTORICAL_FILTERS.searchPlaceholder}
            aria-label={HISTORICAL_FILTERS.searchPlaceholder}
            className="h-10 pl-10"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:flex xl:flex-1 xl:justify-end">
          <Dropdown
            options={HISTORICAL_FILTERS.topics}
            value={topic}
            onChange={setTopic}
            ariaLabel="Topic"
            className="xl:w-52"
          />
          <Dropdown
            options={HISTORICAL_FILTERS.types}
            value={type}
            onChange={setType}
            ariaLabel="Intelligence type"
            align="right"
            className="xl:w-56"
          />
          <Dropdown
            options={HISTORICAL_FILTERS.periods}
            value={period}
            onChange={setPeriod}
            ariaLabel="Time period"
            align="right"
            className="xl:w-44"
          />
        </div>
      </div>

      <IntelligenceTimeline timeline={timeline} />

      <section aria-labelledby="historical-records-title" className="space-y-3 pt-2">
        <h2
          id="historical-records-title"
          className="font-fontPrimary text-xl font-semibold text-textPrimary sm:text-2xl"
        >
          {HISTORICAL_RECORDS_TABLE.title}
        </h2>
        <HistoricalRecordsTable records={records} />
      </section>
    </div>
  );
}
