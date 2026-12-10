import { LuInfo } from "react-icons/lu";
import { HISTORICAL_DATA_BADGE } from "@/constants/historicalIntelligence";

/**
 * "Illustrative data ⓘ" pill used across the Historical Intelligence pages. The explanation shows as a
 * tooltip and is read out to screen readers.
 */
export default function IllustrativeDataBadge({ className = "" }) {
  return (
    <span
      title={HISTORICAL_DATA_BADGE.hint}
      className={`inline-flex items-center gap-1.5 rounded-full border border-borderInput bg-bgSurface px-3 py-1 text-xs font-medium whitespace-nowrap text-textSecondary ${className}`}
    >
      {HISTORICAL_DATA_BADGE.label}
      <LuInfo className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="sr-only">: {HISTORICAL_DATA_BADGE.hint}</span>
    </span>
  );
}
