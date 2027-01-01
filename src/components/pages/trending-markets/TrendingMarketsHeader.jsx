import Image from "next/image";
import { LuChartColumn, LuLayers, LuShieldCheck, LuTrendingUp, LuUsers, LuZap } from "react-icons/lu";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { TRENDING_HERO } from "@/constants/trendingMarkets";

const FEATURE_ICONS = {
  zap: LuZap,
  layers: LuLayers,
  bars: LuChartColumn,
  users: LuUsers,
  shieldCheck: LuShieldCheck,
};

/**
 * Trending Markets hero header with breadcrumb, eyebrow, 5 feature pills, and top-right chart/globe artwork.
 */
export default function TrendingMarketsHeader() {
  return (
    <header className="relative flex items-start justify-between gap-6">
      <div className="relative z-10 min-w-0 flex-1 md:max-w-[66%]">
        <Breadcrumbs items={TRENDING_HERO.breadcrumbs} />

        <p className="mt-3 flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-accentCyan">
          <LuTrendingUp aria-hidden="true" className="h-4 w-4" />
          {TRENDING_HERO.eyebrow}
        </p>

        <h1 className="mt-1 font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">
          {TRENDING_HERO.title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-textSecondary">
          {TRENDING_HERO.subtitle}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {TRENDING_HERO.features.map((f) => {
            const Icon = FEATURE_ICONS[f.icon] || LuZap;
            return (
              <li key={f.label} className="flex items-center gap-2 text-xs font-medium text-textPrimary">
                <span
                  className="grid h-6 w-6 place-items-center rounded-full"
                  style={{ backgroundColor: `${f.color}24`, color: f.color }}
                >
                  <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                {f.label}
              </li>
            );
          })}
        </ul>
      </div>

      <div
        aria-hidden="true"
        className="edge-art-glow pointer-events-none hidden shrink-0 select-none md:block md:h-52 md:w-88 xl:h-60 xl:w-[28rem]"
      >
        <Image
          src={TRENDING_HERO.image.src}
          alt=""
          width={TRENDING_HERO.image.width}
          height={TRENDING_HERO.image.height}
          priority
          className="edge-glow-image edge-glow-centered h-full w-full object-contain"
        />
      </div>
    </header>
  );
}
