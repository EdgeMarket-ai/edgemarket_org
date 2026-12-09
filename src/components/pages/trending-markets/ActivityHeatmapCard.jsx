import DashboardPanel from "@/components/common/DashboardPanel";
import { WorldDotMap } from "@/components/svg/WorldDotMap";
import { ACTIVITY_HEATMAP } from "@/constants/trendingMarkets";

const { legend } = ACTIVITY_HEATMAP;

/**
 * Where market activity is concentrated around the world, with a low → high colour scale.
 */
export default function ActivityHeatmapCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="activity-heatmap-title"
      title={ACTIVITY_HEATMAP.title}
      subtitle={ACTIVITY_HEATMAP.subtitle}
      viewAll={{ label: ACTIVITY_HEATMAP.viewAllLabel, href: ACTIVITY_HEATMAP.viewAllHref }}
      bodyClassName="flex flex-col"
      className={className}
    >
      <WorldDotMap hotspots={ACTIVITY_HEATMAP.hotspots} crop className="block h-auto max-h-44 w-full flex-1" />

      <div className="mt-3 flex items-center gap-3 text-xs">
        <span className="shrink-0 text-textSecondary">{legend.label}</span>
        <div className="flex-1">
          <div
            role="img"
            aria-label={`${legend.label}: ${legend.low} to ${legend.high}`}
            className="h-1.5 w-full rounded-full bg-linear-to-r from-accentBlue via-accentPurple to-danger"
          />
          <div className="mt-1 flex justify-between text-[10px] text-textPlaceholder">
            <span>{legend.low}</span>
            <span>{legend.high}</span>
          </div>
        </div>
        <span className="shrink-0 text-textPrimary">{legend.high}</span>
      </div>
    </DashboardPanel>
  );
}
