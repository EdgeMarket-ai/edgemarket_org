import DashboardPanel from "@/components/common/DashboardPanel";
import { WorldDotMap } from "@/components/svg/WorldDotMap";
import { ACTIVITY_HEATMAP } from "@/constants/trendingMarkets";

/**
 * Activity Heatmap with WorldDotMap and Top Regions (24h) horizontal bar breakdown.
 */
export default function ActivityHeatmapCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="activity-heatmap-title"
      title={ACTIVITY_HEATMAP.title}
      viewAll={{ label: ACTIVITY_HEATMAP.viewAllLabel, href: ACTIVITY_HEATMAP.viewAllHref }}
      bodyClassName="flex flex-col"
      className={className}
    >
      <WorldDotMap hotspots={ACTIVITY_HEATMAP.hotspots} crop className="block h-auto max-h-36 w-full" />

      <div className="mt-3">
        <p className="mb-2 text-xs font-semibold text-textPrimary">{ACTIVITY_HEATMAP.regionsTitle}</p>
        <ul className="space-y-1.5 text-xs">
          {ACTIVITY_HEATMAP.regions.map((region) => (
            <li key={region.name} className="flex items-center gap-2.5">
              <span className="w-3 shrink-0 text-textSecondary">{region.rank}</span>
              <span className="w-28 shrink-0 truncate text-textPrimary">{region.name}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-bgSurface">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-accentCyan to-actionPrimary"
                  style={{ width: `${Math.min(100, region.share * 3)}%` }}
                />
              </span>
              <span className="w-11 shrink-0 text-right font-semibold tabular-nums text-textPrimary">
                {region.share}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </DashboardPanel>
  );
}
