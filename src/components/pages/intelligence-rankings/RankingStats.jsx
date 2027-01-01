import { LuArrowDown, LuArrowUp, LuLayers, LuSquareCheck, LuTarget, LuTrophy, LuUsers } from "react-icons/lu";
import Card from "@/components/common/Card";
import { RANKINGS_STATS } from "@/constants/intelligenceRankings";

const STAT_ICONS = {
  users: LuUsers,
  checkSquare: LuSquareCheck,
  target: LuTarget,
  layers: LuLayers,
  trophy: LuTrophy,
};

/**
 * Five toned KPI stat cards for Intelligence Rankings.
 */
export default function RankingStats() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      {RANKINGS_STATS.map((stat) => {
        const Icon = STAT_ICONS[stat.icon] || LuUsers;
        const deltaColor =
          stat.deltaTone === "verify" || stat.trend === "up" ? "text-badgeVerify" : "text-danger";
        const Arrow = stat.trend === "down" ? LuArrowDown : LuArrowUp;

        return (
          <li key={stat.id} className="min-w-0 last:col-span-2 md:last:col-span-1">
            <Card
              variant="neon"
              tone={stat.tone}
              size="md"
              className="flex h-full flex-col justify-between text-center"
            >
              <div className="flex items-center justify-center gap-3">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                  style={{ backgroundColor: `${stat.color}24`, color: stat.color }}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="text-left text-xs leading-tight text-textSecondary">{stat.label}</p>
              </div>

              <p className="mt-2 font-fontPrimary text-2xl font-bold tabular-nums text-textPrimary sm:text-3xl">
                {stat.value}
              </p>

              {stat.change ? (
                <p className={`mt-1 flex items-center justify-center gap-1 text-xs font-semibold ${deltaColor}`}>
                  <Arrow aria-hidden="true" className="h-3.5 w-3.5" />
                  {stat.change}
                </p>
              ) : (
                <p className="mt-1 text-xs text-textSecondary">{stat.note}</p>
              )}
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
