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
      <div className="-mt-3 flex items-center gap-3 text-11 text-textPlaceholder">
        <p className="min-w-0 flex-1 text-xs text-textSecondary">{FASTEST_GROWING.subtitle}</p>
        <span className="w-14 shrink-0 text-right">{columns.activity}</span>
        <span className="w-20 shrink-0 text-right">{columns.participants}</span>
      </div>

      <ol className="mt-4 space-y-4">
        {FASTEST_GROWING.rows.map((row, index) => (
          <li key={row.id} className="flex items-center gap-3">
            <span className="w-3 shrink-0 text-xs text-textSecondary">{index + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="text-xs leading-snug text-textPrimary">{row.question}</p>
              {row.category && <p className="mt-0.5 text-11 text-textSecondary">{row.category}</p>}
            </div>
            <DeltaValue value={row.growth} className="w-14 shrink-0 justify-end text-xs" />
            <span className="w-20 shrink-0 text-right text-xs tabular-nums text-textPrimary">
              {row.participants}
            </span>
          </li>
        ))}
      </ol>
    </DashboardPanel>
  );
}
