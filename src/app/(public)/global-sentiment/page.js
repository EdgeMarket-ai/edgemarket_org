
import GlobalSentimentHeader from "@/components/pages/global-sentiment/globalSentimentHeader";
import OverviewStats from "@/components/pages/overview/OverviewStats";

export const metadata = {
  title: "Overview | Global Sentiment",
  description:
    "Global sentiment of Web3 intelligence: predictions, validated outcomes, sentiment and AI insights.",
};

export default function GlobalSentimentPage() {
  return (
    <div className="space-y-4 px-4 pt-6 pb-8 sm:px-6 lg:px-6 xl:px-8">
      <GlobalSentimentHeader />
      <OverviewStats />

      {/* <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <IntelligenceActivityCard className="xl:col-span-7" />
        <GlobalSentimentCard className="xl:col-span-5" />
      </div> */}

      {/* <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <TrendingMarketsCard className="md:col-span-2 xl:col-span-1" />
        <TopSubjectsCard />
        <RecentOutcomesCard />
      </div> */}

      {/* <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <AiInsightsCard className="xl:col-span-5" />
        <IntelligenceHeatmapCard className="xl:col-span-7" />
      </div> */}

      {/* <OverviewCta /> */}
    </div>
  );
}
