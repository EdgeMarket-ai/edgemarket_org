import ChartLegend from "@/components/charts/ChartLegend";
import DonutChart from "@/components/charts/DonutChart";
import ProgressBar from "@/components/charts/ProgressBar";
import { WorldDotMap } from "@/components/svg/WorldDotMap";
import { INTELLIGENCE_HEATMAP } from "@/constants/overview";
import DashboardPanel from "@/components/common/DashboardPanel";

const { regions, activityByType } = INTELLIGENCE_HEATMAP;
const maxRegion = Math.max(...regions.items.map((r) => r.value));
const typeLegend = activityByType.items.map((item) => ({ ...item, valueLabel: `${item.value}%` }));

/**
 * Global activity heatmap with regional ranking bars and an activity-by-type donut.
 */
export default function IntelligenceHeatmapCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="intelligence-heatmap-title"
      title={INTELLIGENCE_HEATMAP.title}
      viewAll={{ label: INTELLIGENCE_HEATMAP.viewAllLabel, href: INTELLIGENCE_HEATMAP.viewAllHref }}
      className={className}
    >
      {/* Full-width map. Its height follows the card width but is capped, so wide cards trim the top
          and bottom of the map instead of growing taller. */}
      <WorldDotMap
        hotspots={INTELLIGENCE_HEATMAP.hotspots}
        crop
        className="-mt-2 block h-auto max-h-48 w-full"
      />

      <div className="mt-3 grid grid-cols-1 gap-6 border-t border-borderPrimary pt-3 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-borderPrimary">
        <section aria-labelledby="top-regions-title" className="sm:pr-5">
          <h3 id="top-regions-title" className="text-xs font-medium text-textPrimary">
            {regions.title}
          </h3>
          <ol className="mt-3 space-y-2">
            {regions.items.map((region, index) => (
              <li key={region.id} className="flex items-center gap-3 text-xs">
                <span className="w-3 shrink-0 text-textSecondary">{index + 1}</span>
                <span className="w-24 shrink-0 truncate text-textSecondary">{region.label}</span>
                <ProgressBar
                  value={region.value}
                  max={maxRegion}
                  tone="blue"
                  size="sm"
                  label={`${region.label} ${region.value}%`}
                  className="flex-1"
                />
                <span className="w-11 shrink-0 text-right tabular-nums text-textPrimary">
                  {region.value}%
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="activity-type-title" className="sm:pl-5">
          <h3 id="activity-type-title" className="text-xs font-medium text-textPrimary">
            {activityByType.title}
          </h3>
          <div className="mt-3 flex items-center gap-4 2xl:gap-5">
            <DonutChart
              segments={activityByType.items}
              strokeWidth={16}
              ariaLabel={activityByType.items.map((i) => `${i.label} ${i.value}%`).join(", ")}
              className="w-20 2xl:w-24"
            />
            <ChartLegend items={typeLegend} stacked valuePosition="end" className="min-w-0 flex-1" />
          </div>
        </section>
      </div>
    </DashboardPanel>
  );
}
