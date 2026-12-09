"use client";

import { useMemo, useState } from "react";
import { LuExternalLink } from "react-icons/lu";
import AvatarStack from "@/components/common/AvatarStack";
import Card from "@/components/common/Card";
import DataTable from "@/components/common/DataTable";
import FilterToolbar from "@/components/common/FilterToolbar";
import MarketQuestion from "@/components/common/MarketQuestion";
import TableFooter from "@/components/common/TableFooter";
import {
  OUTCOME_FILTERS,
  OUTCOMES_TABLE,
  VALIDATED_OUTCOMES,
} from "@/constants/truthValidation";
import { getPageWindow } from "@/utils/pagination";
import { OutcomePill, ResultValue, ValidationStatusBadge } from "./OutcomeCells";

const { columns } = OUTCOMES_TABLE;

const SORTERS = {
  latest: (a, b) => a.daysAgo - b.daysAgo,
  oldest: (a, b) => b.daysAgo - a.daysAgo,
  validators: (a, b) => b.validators.count - a.validators.count,
};

const tableColumns = [
  {
    key: "market",
    header: columns.market,
    className: "min-w-52 pr-4",
    render: (row) => <MarketQuestion icon={row.icon} question={row.question} category={row.category} />,
  },
  {
    key: "outcome",
    header: columns.outcome,
    align: "center",
    className: "px-2",
    render: (row) => <OutcomePill value={row.outcome} />,
  },
  {
    key: "result",
    header: columns.result,
    align: "center",
    className: "px-2",
    render: (row) => <ResultValue value={row.result} caption={OUTCOMES_TABLE.finalLabel} />,
  },
  {
    key: "status",
    header: columns.status,
    className: "px-2",
    render: (row) => <ValidationStatusBadge status={row.status} />,
  },
  {
    key: "validators",
    header: columns.validators,
    className: "px-2 whitespace-nowrap",
    render: (row) => (
      <span className="inline-flex items-center gap-3">
        <AvatarStack
          initials={row.validators.sample}
          total={row.validators.count}
          label={`${row.validators.count} validators`}
        />
        <span className="text-13 tabular-nums text-textPrimary">{row.validators.count}</span>
      </span>
    ),
  },
  {
    key: "validated",
    header: columns.validated,
    className: "px-2 whitespace-nowrap",
    render: (row) => (
      <span className="flex flex-col leading-snug">
        <span className="text-textPrimary">{row.validatedDate}</span>
        <span className="text-textSecondary">{row.validatedTime}</span>
      </span>
    ),
  },
  {
    key: "evidence",
    header: columns.evidence,
    className: "pl-2 whitespace-nowrap",
    render: (row) => (
      <a
        href={row.evidenceHref}
        className="inline-flex items-center gap-1.5 font-medium text-accentBlue transition-colors hover:text-accentCyan"
      >
        {OUTCOMES_TABLE.evidenceLabel}
        <LuExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">for {row.question}</span>
      </a>
    ),
  },
];

/**
 * Searchable, filterable table of community-validated outcomes with pagination.
 */
export default function OutcomesPanel() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [time, setTime] = useState("all");
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);

  const filtersActive = search.trim() !== "" || category !== "all" || status !== "all" || time !== "all";

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return VALIDATED_OUTCOMES.filter((row) => {
      if (query && !`${row.question} ${row.category}`.toLowerCase().includes(query)) return false;
      if (category !== "all" && row.category !== category) return false;
      if (status !== "all" && row.status !== status) return false;
      if (time !== "all" && row.daysAgo > Number(time)) return false;
      return true;
    }).sort(SORTERS[sort]);
  }, [search, category, status, time, sort]);

  const total = filtersActive ? rows.length : OUTCOMES_TABLE.totalOutcomes;
  const { totalPages, currentPage, start, end } = getPageWindow(total, page, OUTCOMES_TABLE.pageSize);

  const updateFilter = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  return (
    <Card id="outcomes" hover={false} className="scroll-mt-20" aria-label={OUTCOMES_TABLE.caption}>
      <FilterToolbar
        search={{
          value: search,
          onChange: updateFilter(setSearch),
          placeholder: OUTCOME_FILTERS.searchPlaceholder,
        }}
        filters={[
          { id: "category", options: OUTCOME_FILTERS.categories, value: category, onChange: updateFilter(setCategory), ariaLabel: "Category", className: "xl:w-40" },
          { id: "status", options: OUTCOME_FILTERS.statuses, value: status, onChange: updateFilter(setStatus), ariaLabel: "Validation status", className: "xl:w-36" },
          { id: "time", options: OUTCOME_FILTERS.times, value: time, onChange: updateFilter(setTime), ariaLabel: "Time range", className: "xl:w-36" },
          { id: "sort", options: OUTCOME_FILTERS.sorts, value: sort, onChange: updateFilter(setSort), ariaLabel: "Sort outcomes", className: "xl:w-40" },
        ]}
        inlineFrom="xl"
      />

      <div className="mt-4">
        {rows.length > 0 ? (
          <DataTable
            columns={tableColumns}
            rows={rows}
            caption={OUTCOMES_TABLE.caption}
            minWidthClass="min-w-4xl"
          />
        ) : (
          <p className="py-10 text-center text-13 text-textSecondary">{OUTCOMES_TABLE.emptyLabel}</p>
        )}
      </div>

      <TableFooter
        start={start}
        end={end}
        total={total}
        noun="outcomes"
        nounSingular="outcome"
        page={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Card>
  );
}
