import DashboardPanel from "@/components/common/DashboardPanel";
import DeltaValue from "@/components/common/DeltaValue";
import { HOT_RIGHT_NOW } from "@/constants/trendingMarkets";

const { columns } = HOT_RIGHT_NOW;

/**
 * The five markets heating up fastest, each with its activity count and growth.
 */
export default function HotRightNowCard({ className = "" }) {
  return (
    <DashboardPanel
      id="hot-right-now"
      titleId="hot-right-now-title"
      title={HOT_RIGHT_NOW.title}
      viewAll={{ href: HOT_RIGHT_NOW.viewAllHref }}
      className={className}
    >
      <div className="mb-2 flex items-center gap-3 border-b border-borderPrimary pb-1.5 text-11 text-textSecondary">
        <span className="w-3 shrink-0">{columns.rank}</span>
        <span className="min-w-0 flex-1" />
        <span className="w-14 shrink-0 text-right">{columns.markets}</span>
        <span className="w-14 shrink-0 text-right">{columns.change}</span>
      </div>

      <ol className="space-y-3">
        {HOT_RIGHT_NOW.rows.map((row, index) => (
          <li key={row.id} className="flex items-center gap-3">
            <span className="w-3 shrink-0 text-xs text-textSecondary">{index + 1}</span>
            <p className="min-w-0 flex-1 text-xs leading-snug text-textPrimary">{row.question}</p>
            <span className="w-14 shrink-0 text-right text-xs font-medium tabular-nums text-textPrimary">
              {row.activity}
            </span>
            <DeltaValue value={row.delta} className="w-14 shrink-0 justify-end text-xs" />
          </li>
        ))}
      </ol>
    </DashboardPanel>
  );
}
