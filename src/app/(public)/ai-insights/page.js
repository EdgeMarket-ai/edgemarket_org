import AiInsightsView from "@/components/pages/ai-insights/AiInsightsView";

export const metadata = {
  title: "Overview | AI Insights",
  description: "AI-powered market, social and on-chain intelligence: insights, forecasts and opportunities.",
};

export default function AiInsightsPage() {
  return (
    <div className="px-4 pt-6 pb-8 sm:px-6 xl:px-8">
      <AiInsightsView />
    </div>
  );
}
