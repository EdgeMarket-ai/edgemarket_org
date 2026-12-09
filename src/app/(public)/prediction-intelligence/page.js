import AboutPredictionCard from "@/components/pages/prediction-intelligence/AboutPredictionCard";
import ConvictionLevelsCard from "@/components/pages/prediction-intelligence/ConvictionLevelsCard";
import MarketsPanel from "@/components/pages/prediction-intelligence/MarketsPanel";
import PredictionHero from "@/components/pages/prediction-intelligence/PredictionHero";
import PredictionStats from "@/components/pages/prediction-intelligence/PredictionStats";
import PredictionTabsBar from "@/components/pages/prediction-intelligence/PredictionTabsBar";
import ProbabilityDistributionCard from "@/components/pages/prediction-intelligence/ProbabilityDistributionCard";
import TopMoversCard from "@/components/pages/prediction-intelligence/TopMoversCard";
import YesProbabilityTrendCard from "@/components/pages/prediction-intelligence/YesProbabilityTrendCard";

export const metadata = {
  title: "Prediction Intelligence | EdgeMarket",
  description:
    "Explore community predictions across Web3: probabilities, conviction levels, trading activity and historical performance.",
};

export default function PredictionIntelligencePage() {
  return (
    <div className="space-y-4 px-4 pt-6 pb-8 sm:px-6 lg:px-6 xl:px-8">
      <PredictionHero />
      <PredictionStats />
      <PredictionTabsBar />
      <MarketsPanel />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-10">
        <ProbabilityDistributionCard className="2xl:col-span-3" />
        <YesProbabilityTrendCard className="md:order-last md:col-span-2 xl:order-none xl:col-span-1 2xl:col-span-4" />
        <ConvictionLevelsCard className="2xl:col-span-3" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <TopMoversCard className="xl:col-span-2" />
        <AboutPredictionCard />
      </div>
    </div>
  );
}
