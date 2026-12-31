import { LuListFilter } from "react-icons/lu";
import Button from "@/components/common/Button";
import { OVERVIEW_HEADER } from "@/constants/overview";

/**
 * Intelligence Overview page title row with eyebrow, live "last updated" status and filter action.
 */
export default function OverviewHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1 flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-accentCyan">
          <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-accentCyan" />
          {OVERVIEW_HEADER.eyebrow}
        </p>
        <h1 className="font-fontPrimary text-2xl font-bold text-textPrimary sm:text-4xl">
          {OVERVIEW_HEADER.title}
        </h1>
        <p className="mt-1 text-13 text-textSecondary">{OVERVIEW_HEADER.subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        <p className="flex items-center gap-2 text-xs text-textSecondary">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-badgeVerify animate-pulse" />
          {OVERVIEW_HEADER.lastUpdatedLabel}
        </p>
        <Button variant="secondary" size="md">
          <LuListFilter className="h-4 w-4" aria-hidden="true" />
          <span>{OVERVIEW_HEADER.filterLabel}</span>
        </Button>
      </div>
    </div>
  );
}
