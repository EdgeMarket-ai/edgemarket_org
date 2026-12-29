import AiForecasts from "@/components/pages/ai-insights/AiForecasts";
import AiInsightsHeader from "@/components/pages/ai-insights/AiInsightsHeader";
import AiStats from "@/components/pages/ai-insights/AiStats";
import AiSummary from "@/components/pages/ai-insights/AiSummary";
import AiTabs from "@/components/pages/ai-insights/AiTabs";
import ConfidenceMeter from "@/components/pages/ai-insights/ConfidenceMeter";
import IntelligenceFeed from "@/components/pages/ai-insights/IntelligenceFeed";
import KeyInsights from "@/components/pages/ai-insights/KeyInsights";
import MarketInsight from "@/components/pages/ai-insights/MarketInsight";

export const metadata = {
  title: "Overview | AI Insights",
  description: "AI-powered market, social and on-chain intelligence: insights, forecasts and opportunities.",
};

export default function AiInsightsPage() {
  return (
    <div className="space-y-3 px-4 pt-6 pb-8 sm:px-6 xl:px-8">
      <AiInsightsHeader />
      <AiStats />
      <AiSummary />
      <AiTabs />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <MarketInsight className="lg:col-span-8" />
        <AiForecasts className="lg:col-span-4" />
        <KeyInsights className="lg:col-span-7 xl:col-span-8" />
        <ConfidenceMeter className="lg:col-span-5 xl:col-span-4" />
      </div>

      <IntelligenceFeed />
    </div>
  );
}
