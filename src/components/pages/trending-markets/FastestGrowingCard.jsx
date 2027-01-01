import DashboardPanel from "@/components/common/DashboardPanel";
import DeltaValue from "@/components/common/DeltaValue";
import { FASTEST_GROWING } from "@/constants/trendingMarkets";

const { columns } = FASTEST_GROWING;

/**
 * Markets whose activity grew the most over the last 24h.
 */
export default function FastestGrowingCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="fastest-growing-title"
      title={FASTEST_GROWING.title}
      viewAll={{ href: FASTEST_GROWING.viewAllHref }}
      className={className}
    >
      <div className="mb-2 flex items-center gap-3 border-b border-borderPrimary pb-1.5 text-11 text-textSecondary">
        <span className="w-3 shrink-0">{columns.rank}</span>
        <span className="min-w-0 flex-1">{columns.market}</span>
        <span className="w-20 shrink-0 text-right">{columns.growth}</span>
        <span className="w-14 shrink-0 text-right">{columns.activity}</span>
      </div>

      <ol className="space-y-3">
        {FASTEST_GROWING.rows.map((row, index) => (
          <li key={row.id} className="flex items-center gap-3">
            <span className="w-3 shrink-0 text-xs text-textSecondary">{index + 1}</span>
            <p className="min-w-0 flex-1 text-xs leading-snug text-textPrimary">{row.question}</p>
            <DeltaValue value={row.growth} className="w-20 shrink-0 justify-end text-xs" />
            <span className="w-14 shrink-0 text-right text-xs tabular-nums text-textPrimary">
              {row.activity}
            </span>
          </li>
        ))}
      </ol>
    </DashboardPanel>
  );
}
