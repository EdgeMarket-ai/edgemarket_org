import { LuFlame } from "react-icons/lu";
import DashboardPanel from "@/components/common/DashboardPanel";
import DeltaValue from "@/components/common/DeltaValue";
import { HOT_RIGHT_NOW } from "@/constants/trendingMarkets";
import { TONES } from "@/constants/tones";

/**
 * The five markets heating up fastest, each with its activity count and growth.
 */
export default function HotRightNowCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="hot-right-now-title"
      title={HOT_RIGHT_NOW.title}
      viewAll={{ href: HOT_RIGHT_NOW.viewAllHref }}
      className={className}
    >
      <ol className="space-y-4">
        {HOT_RIGHT_NOW.rows.map((row, index) => (
          <li key={row.id} className="flex items-center gap-3">
            <LuFlame className={`h-4 w-4 shrink-0 ${TONES[row.tone].text}`} aria-hidden="true" />
            <span className="w-3 shrink-0 text-xs text-textSecondary">{index + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="text-xs leading-snug text-textPrimary">{row.question}</p>
              <p className="mt-0.5 text-11 text-textSecondary">{row.category}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-xs font-medium tabular-nums text-textPrimary">{row.activity}</p>
              <DeltaValue value={row.delta} className="text-11" />
            </div>
          </li>
        ))}
      </ol>
    </DashboardPanel>
  );
}
