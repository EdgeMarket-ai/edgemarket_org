import { LuArrowUp } from "react-icons/lu";
import { LIVE_PULSE_DATA } from "@/constants/home";

/**
 * Frosted glassmorphic live telemetry card overlaid on the hero globe visual.
 */
export default function LiveIntelligencePulse({ className = "" }) {
  return (
    <div
      className={`top-12 rounded-2xl border border-borderInput bg-bgGlass p-5 shadow-2xl backdrop-blur-2xl sm:p-6 ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-borderPrimary/70 pb-3.5">
        <h2 className="font-fontPrimary text-base font-semibold text-textPrimary">
          {LIVE_PULSE_DATA.title}
        </h2>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-badgeVerify">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-badgeVerify animate-pulse"
          />
          {LIVE_PULSE_DATA.statusLabel}
        </span>
      </div>

      <ul className="divide-y divide-borderPrimary/50">
        {LIVE_PULSE_DATA.metrics.map((metric) => (
          <li
            key={metric.id}
            className="grid grid-cols-12 items-center gap-2 py-3 last:pb-0"
          >
            <span className="col-span-6 text-xs text-textSecondary sm:text-13">
              {metric.label}
            </span>
            <span className="col-span-3 font-fontPrimary text-sm font-bold tabular-nums text-textPrimary sm:text-base">
              {metric.value}
            </span>
            <span className="col-span-3 flex justify-end">
              <span className="inline-flex items-center gap-0.5 rounded-md bg-badgeVerify/10 px-2 py-0.5 text-11 font-semibold tabular-nums text-badgeVerify sm:text-xs">
                <LuArrowUp className="h-3 w-3 shrink-0" aria-hidden="true" />
                {metric.delta}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
