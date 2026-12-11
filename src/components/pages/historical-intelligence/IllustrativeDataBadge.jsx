import { LuInfo } from "react-icons/lu";
import { HISTORICAL_DATA_BADGE } from "@/constants/historicalIntelligence";

/**
 * "Illustrative data ⓘ" pill used across the Historical Intelligence pages (other pages pass their own
 * `label` / `hint`). The explanation shows as a tooltip and is read out to screen readers.
 */
export default function IllustrativeDataBadge({
  label = HISTORICAL_DATA_BADGE.label,
  hint = HISTORICAL_DATA_BADGE.hint,
  className = "",
}) {
  return (
    <span
      title={hint}
      className={`inline-flex items-center gap-1.5 rounded-full border border-borderInput bg-bgSurface px-3 py-1 text-xs font-medium whitespace-nowrap text-textSecondary ${className}`}
    >
      {label}
      <LuInfo className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="sr-only">: {hint}</span>
    </span>
  );
}
