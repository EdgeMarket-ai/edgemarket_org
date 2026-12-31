import { LuArrowUp, LuCoins, LuLayers, LuTarget, LuTrendingUp, LuUsers } from "react-icons/lu";
import Card from "@/components/common/Card";
import { TRENDING_STATS } from "@/constants/trendingMarkets";

const STAT_ICONS = {
  layers: LuLayers,
  coins: LuCoins,
  users: LuUsers,
  trendUp: LuTrendingUp,
  target: LuTarget,
};

/**
 * Five toned KPI stat cards for Trending Markets.
 */
export default function TrendingMarketsStats() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      {TRENDING_STATS.map((stat) => {
        const Icon = STAT_ICONS[stat.icon] || LuLayers;
        return (
          <li key={stat.id} className="min-w-0 last:col-span-2 md:last:col-span-1">
            <Card
              variant="neon"
              tone={stat.tone}
              size="md"
              className="flex h-full flex-col justify-between"
            >
              <div className="flex items-start gap-3">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ backgroundColor: `${stat.color}24`, color: stat.color }}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-textSecondary">{stat.label}</p>
                  <p className="mt-0.5 font-fontPrimary text-2xl font-bold tabular-nums text-textPrimary sm:text-3xl">
                    {stat.value}
                  </p>
                </div>
              </div>
              <p className="mt-2 flex items-center justify-center gap-1 text-xs font-semibold text-badgeVerify">
                <LuArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
                {stat.change}
              </p>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
