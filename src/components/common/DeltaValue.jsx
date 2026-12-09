import { LuArrowDown, LuArrowUp } from "react-icons/lu";
import { TONES } from "@/constants/tones";

/**
 * Up / down change indicator (arrow + value), coloured by trend or an explicit tone.
 */
export default function DeltaValue({ value, trend = "up", tone, className = "" }) {
  const resolvedTone = tone || (trend === "down" ? "orange" : "verify");
  const Icon = trend === "down" ? LuArrowDown : LuArrowUp;

  return (
    <span
      className={`inline-flex items-center gap-0.5 font-semibold tabular-nums ${TONES[resolvedTone].text} ${className}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span className="sr-only">{trend === "down" ? "Down" : "Up"}</span>
      {value}
    </span>
  );
}
