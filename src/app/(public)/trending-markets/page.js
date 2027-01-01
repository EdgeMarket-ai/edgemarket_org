import ActivityHeatmapCard from "@/components/pages/trending-markets/ActivityHeatmapCard";
import FastestGrowingCard from "@/components/pages/trending-markets/FastestGrowingCard";
import HotRightNowCard from "@/components/pages/trending-markets/HotRightNowCard";
import MarketsPanel from "@/components/pages/trending-markets/MarketsPanel";
import TopPlatformsCard from "@/components/pages/trending-markets/TopPlatformsCard";
import TrendingByCategoryCard from "@/components/pages/trending-markets/TrendingByCategoryCard";
import TrendingIntelligenceCard from "@/components/pages/trending-markets/TrendingIntelligenceCard";
import TrendingMarketsHeader from "@/components/pages/trending-markets/TrendingMarketsHeader";
import TrendingMarketsStats from "@/components/pages/trending-markets/TrendingMarketsStats";

export const metadata = {
  title: "Trending Markets | EdgeMarket",
  description:
    "Discover the most active prediction markets, rising topics and fast-growing opportunities across EdgeMarket, GatePredict and leading external platforms.",
};

export default function TrendingMarketsPage() {
  return (
    <div className="space-y-4 px-4 pt-3 pb-8 sm:px-6 xl:px-8">
      <TrendingMarketsHeader />
      <TrendingMarketsStats />
      <MarketsPanel />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <TrendingByCategoryCard />
        <ActivityHeatmapCard />
        <TopPlatformsCard className="md:col-span-2 xl:col-span-1" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <HotRightNowCard />
        <FastestGrowingCard />
        <TrendingIntelligenceCard className="md:col-span-2 xl:col-span-1" />
      </div>
    </div>
  );
}
