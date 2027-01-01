import Image from "next/image";
import { LuGlobe, LuHeart, LuThumbsUp, LuTrendingUp, LuUsers } from "react-icons/lu";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { SOCIAL_HERO } from "@/constants/socialIntelligence";

const FEATURE_ICONS = {
  thumbUp: LuThumbsUp,
  users: LuUsers,
  heart: LuHeart,
  trendUp: LuTrendingUp,
  globe: LuGlobe,
};

/**
 * Votes & Social Intelligence hero header with breadcrumb, eyebrow, 5 feature pills, and top-right community artwork.
 */
export default function SocialIntelligenceHeader() {
  return (
    <header className="relative flex items-start justify-between gap-6">
      <div className="relative z-10 min-w-0 flex-1 md:max-w-[66%]">
        <Breadcrumbs items={SOCIAL_HERO.breadcrumbs} />

        <p className="mt-3 flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-accentCyan">
          <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-accentCyan" />
          {SOCIAL_HERO.eyebrow}
        </p>

        <h1 className="mt-1 font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">
          {SOCIAL_HERO.title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-textSecondary">
          {SOCIAL_HERO.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {SOCIAL_HERO.features.map((f) => {
            const Icon = FEATURE_ICONS[f.icon] || LuUsers;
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
          src={SOCIAL_HERO.image.src}
          alt=""
          width={SOCIAL_HERO.image.width}
          height={SOCIAL_HERO.image.height}
          priority
          className="edge-glow-image edge-glow-centered h-full w-full object-contain"
        />
      </div>
    </header>
  );
}
