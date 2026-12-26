import { LuListFilter } from "react-icons/lu";
import Button from "@/components/common/Button";
import { GLOBAL_SENTIMENT_HEADER } from "@/constants/globalSentiment";

/**
 * Overview page title row with live "last updated" status and filter action.
 */
export default function GlobalSentimentHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-fontPrimary text-2xl font-bold text-textPrimary sm:text-4xl">
          {GLOBAL_SENTIMENT_HEADER.title}
        </h1>
        <p className="mt-1 text-13 text-textSecondary">{GLOBAL_SENTIMENT_HEADER.subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        <p className="flex items-center gap-2 text-xs text-textSecondary">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-badgeVerify animate-pulse" />
          {GLOBAL_SENTIMENT_HEADER.lastUpdatedLabel}
        </p>
        <Button variant="secondary" size="md">
          <LuListFilter className="h-4 w-4" aria-hidden="true" />
          <span>{GLOBAL_SENTIMENT_HEADER.filterLabel}</span>
        </Button>
      </div>
    </div>
  );
}
