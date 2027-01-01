import EcosystemCards from "@/components/pages/prediction-intelligence/EcosystemCards";
import LiquidityCta from "@/components/pages/prediction-intelligence/LiquidityCta";
import OpenMarkets from "@/components/pages/prediction-intelligence/OpenMarkets";
import PredictionActivity from "@/components/pages/prediction-intelligence/PredictionActivity";
import PredictionHeader from "@/components/pages/prediction-intelligence/PredictionHeader";
import PredictionSources from "@/components/pages/prediction-intelligence/PredictionSources";
import PredictionStats from "@/components/pages/prediction-intelligence/PredictionStats";
import SourceShare from "@/components/pages/prediction-intelligence/SourceShare";
import TopTopics from "@/components/pages/prediction-intelligence/TopTopics";

export const metadata = {
  title: "Overview | Prediction Intelligence",
  description: "Real-time prediction data from EdgeMarket and GatePredict's liquidity-backed prediction markets.",
};

export default function PredictionIntelligencePage() {
  return (
    <div className="space-y-3 px-4 pt-6 pb-8 sm:px-6 xl:px-8">
      <PredictionHeader />
      <PredictionSources />
      <PredictionStats />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <PredictionActivity className="lg:col-span-8" />
        <SourceShare className="lg:col-span-4" />
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <OpenMarkets />
        <TopTopics />
      </div>

      <EcosystemCards />
      <LiquidityCta />
    </div>
  );
}
