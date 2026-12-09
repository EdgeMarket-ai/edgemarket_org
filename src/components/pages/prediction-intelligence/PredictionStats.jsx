import Card from "@/components/common/Card";
import DeltaValue from "@/components/common/DeltaValue";
import {
  PREDICTION_STATS,
  PREDICTION_STAT_CAPTION,
  PREDICTION_STAT_ICON_MAP,
} from "@/constants/predictionIntelligence";
import { TONES } from "@/constants/tones";

/**
 * Five KPI tiles: icon tile on the left, label / value / change on the right.
 */
export default function PredictionStats() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      {PREDICTION_STATS.map((stat) => {
        const Icon = PREDICTION_STAT_ICON_MAP[stat.id];
        const tone = TONES[stat.tone] || TONES.blue;

        return (
          <li key={stat.id} className="min-w-0 last:col-span-2 md:last:col-span-1">
            {/* Icon + label share the top row; the figures get the full card width below
                (centred on mobile, tucked under the label once tiles are wide enough). */}
            <Card className="flex h-full flex-wrap items-center gap-x-3 gap-y-3 md:items-start md:gap-y-1">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-linear-to-b ${tone.tile}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="min-w-0 flex-1 text-11 leading-tight text-textSecondary sm:text-sm">
                {stat.label}
              </p>
              <div className="basis-full text-center md:pl-13 md:text-left xl:pl-0 2xl:pl-13">
                <p className="font-fontPrimary text-xl font-semibold tabular-nums text-textPrimary sm:text-2xl">
                  {stat.value}
                </p>
                <DeltaValue value={stat.delta} trend={stat.trend} className="mt-1 text-xs" />
                <p className="mt-0.5 text-11 whitespace-nowrap text-textPlaceholder">
                  {PREDICTION_STAT_CAPTION}
                </p>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
