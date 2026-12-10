import { LuArrowUp } from "react-icons/lu";
import Card from "@/components/common/Card";
import { LIVE_PULSE_DATA } from "@/constants/home";

/**
 * Frosted glassmorphic live telemetry card overlaid on the hero globe visual.
 *
 * On desktop (lg+) the hero sizes this card as a share of its width. When it ends up narrower than 24rem
 * (roughly 1024–1430px viewports) the `lg:@max-sm:` classes switch to a compact layout: tighter padding,
 * smaller type and fixed value/delta columns, so every label still fits on one line.
 */
export default function LiveIntelligencePulse({ className = "" }) {
  return (
    <div className={`@container ${className}`}>
      <Card variant="glass" hover={false} className="lg:@max-sm:p-4">
        <div className="flex items-center justify-between gap-4 border-b border-borderPrimary/70 pb-2.5 lg:@max-sm:pb-2">
          <h2 className="font-fontPrimary text-base font-semibold text-textPrimary lg:@max-sm:text-sm">
            {LIVE_PULSE_DATA.title}
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-badgeVerify lg:@max-sm:text-11">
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
              className="grid grid-cols-12 items-center gap-2 py-2 last:pb-0 lg:@max-sm:flex lg:@max-sm:gap-1 lg:@max-sm:py-1.5 lg:@max-sm:last:pb-0"
            >
              <span className="col-span-6 text-xs text-textSecondary sm:text-13 lg:@max-sm:min-w-0 lg:@max-sm:flex-1 lg:@max-sm:text-xs">
                {metric.label}
              </span>
              <span className="col-span-3 font-fontPrimary text-sm font-bold tabular-nums text-textPrimary sm:text-base lg:@max-sm:w-12 lg:@max-sm:shrink-0 lg:@max-sm:text-sm">
                {metric.value}
              </span>
              <span className="col-span-3 flex justify-end lg:@max-sm:w-15 lg:@max-sm:shrink-0">
                <span className="inline-flex items-center gap-0.5 rounded-md bg-badgeVerify/10 px-2 py-0.5 text-11 font-semibold tabular-nums text-badgeVerify sm:text-xs lg:@max-sm:px-1.5 lg:@max-sm:text-11">
                  <LuArrowUp className="h-3 w-3 shrink-0" aria-hidden="true" />
                  {metric.delta}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
