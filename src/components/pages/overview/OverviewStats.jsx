import Sparkline from "@/components/charts/Sparkline";
import Card from "@/components/common/Card";
import DeltaValue from "@/components/common/DeltaValue";
import Illustration from "@/components/common/Illustration";
import {
  OVERVIEW_STATS,
  OVERVIEW_STAT_ILLUSTRATIONS,
  STAT_DELTA_CAPTION,
} from "@/constants/overview";
import { TONES } from "@/constants/tones";

/**
 * Six toned KPI tiles with a glowing orb illustration, headline value, day-over-day change and a
 * sparkline that glows and marks its peaks with dots.
 */
export default function OverviewStats() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
      {OVERVIEW_STATS.map((stat) => {
        const tone = TONES[stat.tone] || TONES.blue;

        return (
          <li key={stat.id} className="min-w-0">
            <Card
              className="flex h-full flex-col items-center overflow-hidden px-3 pt-4 pb-0 text-center"
            >
              <Illustration
                name={OVERVIEW_STAT_ILLUSTRATIONS[stat.id]}
                tone={stat.tone}
                size={56}
                className="-m-2 h-14 w-14"
              />
              <p className="mt-3 text-11 leading-tight text-textSecondary sm:text-xs">
                {stat.label}
              </p>
              <p
                className={`mt-1.5 font-fontPrimary text-2xl font-semibold tabular-nums ${
                  stat.highlightValue ? tone.text : "text-textPrimary"
                }`}
              >
                {stat.value}
              </p>
              <DeltaValue value={stat.delta} trend={stat.trend} tone={stat.highlightValue ? stat.tone : undefined} className="mt-1 text-xs" />
              <p className="mt-0.5 text-11 text-textPlaceholder">{STAT_DELTA_CAPTION}</p>
              <Sparkline
                data={stat.sparkline}
                tone={stat.tone}
                glow
                showPeakDots
                className="mt-auto h-10 w-full pt-2"
              />
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
