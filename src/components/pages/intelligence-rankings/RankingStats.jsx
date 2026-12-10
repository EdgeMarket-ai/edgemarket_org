import Card from "@/components/common/Card";
import { RANKINGS_STAT_ICON_MAP, RANKINGS_STATS } from "@/constants/intelligenceRankings";
import { TONES } from "@/constants/tones";

/**
 * Headline leaderboard figures: a tinted outline icon beside the label, the figure underneath.
 */
export default function RankingStats() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {RANKINGS_STATS.map((stat) => {
        const Icon = RANKINGS_STAT_ICON_MAP[stat.id];
        const tone = TONES[stat.tone] || TONES.blue;

        return (
          <li key={stat.id} className="min-w-0">
            <Card hover={false} className="flex h-full flex-col gap-3 sm:p-5">
              <div className="flex items-center gap-3">
                {Icon && <Icon className={`h-6 w-6 shrink-0 sm:h-7 sm:w-7 ${tone.text}`} aria-hidden="true" />}
                <p className="min-w-0 text-xs leading-snug text-textSecondary sm:text-sm">{stat.label}</p>
              </div>
              <p className="font-fontPrimary text-2xl font-semibold tabular-nums text-textPrimary sm:text-3xl">
                {stat.value}
              </p>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
