import RankingsHeader from "@/components/pages/intelligence-rankings/RankingsHeader";
import RankingStats from "@/components/pages/intelligence-rankings/RankingStats";
import RankingsView from "@/components/pages/intelligence-rankings/RankingsView";

export const metadata = {
  title: "Intelligence Rankings | EdgeMarket",
  description:
    "Compare forecasting accuracy, validation quality and community contributions across EdgeMarket, GatePredict and Web3.",
};

export default function IntelligenceRankingsPage() {
  return (
    <div className="space-y-4 px-4 pt-3 pb-8 sm:px-6 xl:px-8">
      <RankingsHeader />
      <RankingStats />
      <RankingsView />
    </div>
  );
}
