import { LuBrain, LuCheck, LuInfo, LuSettings } from "react-icons/lu";
import Card from "@/components/common/Card";
import { HOW_RANKINGS_WORK, RANKING_INSIGHTS } from "@/constants/intelligenceRankings";

/**
 * Pair of explainer cards under the charts: Ranking Insights & How Rankings Work.
 */
export default function RankingInfoCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Card variant="neon" tone="purple" hover={false} className="p-4 sm:p-5">
        <h2 className="flex items-center gap-2.5 font-fontPrimary text-base font-bold text-textPrimary sm:text-lg">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accentPurple/20 text-accentPurple">
            <LuBrain aria-hidden="true" className="h-4.5 w-4.5" />
          </span>
          {RANKING_INSIGHTS.title}
        </h2>

        <ul className="mt-4 space-y-2.5">
          {RANKING_INSIGHTS.points.map((point) => (
            <li key={point} className="flex items-center gap-2.5 text-xs text-textPrimary sm:text-13">
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accentCyan/20 text-accentCyan">
                <LuCheck aria-hidden="true" className="h-3 w-3" />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card hover={false} className="p-4 sm:p-5">
        <h2 className="flex items-center gap-2.5 font-fontPrimary text-base font-bold text-textPrimary sm:text-lg">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accentBlue/20 text-accentBlue">
            <LuSettings aria-hidden="true" className="h-4.5 w-4.5" />
          </span>
          {HOW_RANKINGS_WORK.title}
          <LuInfo aria-hidden="true" title={HOW_RANKINGS_WORK.infoLabel} className="h-3.5 w-3.5 text-textSecondary" />
        </h2>

        <ul className="mt-4 space-y-2.5">
          {HOW_RANKINGS_WORK.points.map((point) => (
            <li key={point.label} className="flex items-start gap-2.5 text-xs text-textSecondary sm:text-13">
              <LuCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accentCyan" />
              <span>
                <strong className="font-semibold text-textPrimary">{point.label}:</strong> {point.text}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
