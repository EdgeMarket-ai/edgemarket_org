import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { RANKINGS_STAT_ILLUSTRATIONS, RANKINGS_STATS } from "@/constants/intelligenceRankings";

/**
 * Headline leaderboard figures: a glowing illustration beside the label, the figure underneath.
 */
export default function RankingStats() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {RANKINGS_STATS.map((stat) => (
        <li key={stat.id} className="min-w-0">
          <Card hover={false} className="flex h-full flex-col gap-3 sm:p-5">
            <div className="flex items-center gap-3">
              {/* The artwork's halo overflows its slot (negative margin keeps the row height). */}
              <Illustration
                name={RANKINGS_STAT_ILLUSTRATIONS[stat.id]}
                tone={stat.tone}
                size={44}
                className="-my-2 -ml-1.5 h-10 w-10 sm:h-11 sm:w-11"
              />
              <p className="min-w-0 text-xs leading-snug text-textSecondary sm:text-sm">{stat.label}</p>
            </div>
            <p className="font-fontPrimary text-2xl font-semibold tabular-nums text-textPrimary sm:text-3xl">
              {stat.value}
            </p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
