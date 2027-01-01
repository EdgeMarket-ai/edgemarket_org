import AiInsightsCard from "@/components/pages/overview/AiInsightsCard";
import GlobalSentimentCard from "@/components/pages/overview/GlobalSentimentCard";
import IntelligenceActivityCard from "@/components/pages/overview/IntelligenceActivityCard";
import IntelligenceHeatmapCard from "@/components/pages/overview/IntelligenceHeatmapCard";
import OverviewCta from "@/components/pages/overview/OverviewCta";
import OverviewHeader from "@/components/pages/overview/OverviewHeader";
import OverviewStats from "@/components/pages/overview/OverviewStats";
import RecentOutcomesCard from "@/components/pages/overview/RecentOutcomesCard";
import TopSubjectsCard from "@/components/pages/overview/TopSubjectsCard";
import TrendingMarketsCard from "@/components/pages/overview/TrendingMarketsCard";

export const metadata = {
  title: "Intelligence Overview | EdgeMarket",
  description:
    "A real-time view of prediction, validation and social intelligence across Web3.",
};

export default function IntelligenceOverviewPage() {
  return (
    <div className="space-y-4 px-4 pt-6 pb-8 sm:px-6 lg:px-6 xl:px-8">
      <OverviewHeader />
      <OverviewStats />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <IntelligenceActivityCard className="xl:col-span-7" />
        <GlobalSentimentCard className="xl:col-span-5" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <TrendingMarketsCard className="md:col-span-2 xl:col-span-1" />
        <TopSubjectsCard />
        <RecentOutcomesCard />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <AiInsightsCard className="xl:col-span-5" />
        <IntelligenceHeatmapCard className="xl:col-span-7" />
      </div>

      <OverviewCta />
    </div>
  );
}
