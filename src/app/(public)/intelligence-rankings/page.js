import PageHero from "@/components/common/PageHero";
import RankingsBoard from "@/components/pages/intelligence-rankings/RankingsBoard";
import RankingsCta from "@/components/pages/intelligence-rankings/RankingsCta";
import RankingStats from "@/components/pages/intelligence-rankings/RankingStats";
import { RANKINGS_DATA_BADGE, RANKINGS_HERO } from "@/constants/intelligenceRankings";

export const metadata = {
  title: "Intelligence Rankings | EdgeMarket",
  description:
    "Compare forecasting accuracy, validation quality and community contributions across EdgeMarket's forecasters, validators and contributors.",
};

export default function IntelligenceRankingsPage() {
  return (
    <div className="space-y-4 px-4 pt-2 pb-8 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <PageHero {...RANKINGS_HERO}>
        <span className="inline-flex items-center rounded-full border border-borderInput bg-bgSurface px-3 py-1 text-xs font-medium text-textSecondary">
          {RANKINGS_DATA_BADGE}
        </span>
      </PageHero>
      <RankingStats />
      <RankingsBoard />
      <RankingsCta />
    </div>
  );
}
