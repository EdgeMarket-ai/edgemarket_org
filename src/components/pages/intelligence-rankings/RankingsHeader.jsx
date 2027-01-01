import Image from "next/image";
import { LuChartColumn, LuLayers, LuLink, LuShieldCheck, LuTarget, LuUsers } from "react-icons/lu";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { RANKINGS_HERO } from "@/constants/intelligenceRankings";

const FEATURE_ICONS = {
  target: LuTarget,
  checkSquare: LuShieldCheck,
  users: LuUsers,
  layers: LuLayers,
  link: LuLink,
};

/**
 * Intelligence Rankings hero header with eyebrow, 5 feature pills, and 50%-enlarged trophy podium artwork.
 */
export default function RankingsHeader() {
  return (
    <header className="relative flex items-start justify-between gap-6">
      <div className="relative z-10 min-w-0 flex-1 md:max-w-[62%]">
        <Breadcrumbs items={RANKINGS_HERO.breadcrumbs} />

        <p className="mt-3 flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-accentCyan">
          <LuChartColumn aria-hidden="true" className="h-4 w-4" />
          {RANKINGS_HERO.eyebrow}
        </p>

        <h1 className="mt-1 font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">
          {RANKINGS_HERO.title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-textSecondary">
          {RANKINGS_HERO.subtitle}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {RANKINGS_HERO.features.map((f) => {
            const Icon = FEATURE_ICONS[f.icon] || LuTarget;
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
        className="edge-art-glow pointer-events-none hidden shrink-0 select-none md:block md:h-56 md:w-96 xl:h-64 xl:w-[30rem]"
      >
        <Image
          src={RANKINGS_HERO.image.src}
          alt=""
          width={RANKINGS_HERO.image.width}
          height={RANKINGS_HERO.image.height}
          priority
          className="edge-glow-image edge-glow-centered h-full w-full object-contain"
        />
      </div>
    </header>
  );
}
