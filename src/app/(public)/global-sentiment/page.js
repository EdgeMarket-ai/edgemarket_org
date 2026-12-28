import CrossPlatformSentiment from "@/components/pages/global-sentiment/CrossPlatformSentiment";
import GlobalSentimentFilters from "@/components/pages/global-sentiment/GlobalSentimentFilters";
import GlobalSentimentHeader from "@/components/pages/global-sentiment/globalSentimentHeader";
import GlobalSentimentStats from "@/components/pages/global-sentiment/GlobalSentimentStats";
import SectorComparison from "@/components/pages/global-sentiment/SectorComparison";
import SentimentByRegion from "@/components/pages/global-sentiment/SentimentByRegion";
import SentimentCta from "@/components/pages/global-sentiment/SentimentCta";
import SentimentMix from "@/components/pages/global-sentiment/SentimentMix";
import SentimentOverTime from "@/components/pages/global-sentiment/SentimentOverTime";
import ShiftingNow from "@/components/pages/global-sentiment/ShiftingNow";
import TopSentimentDrivers from "@/components/pages/global-sentiment/TopSentimentDrivers";

export const metadata = {
  title: "Overview | Global Sentiment",
  description:
    "Global sentiment of Web3 intelligence: predictions, validated outcomes, sentiment and AI insights.",
};

export default function GlobalSentimentPage() {
  return (
    <div className="space-y-3 bg-[#040a1f] px-4 pt-6 pb-8 sm:px-6 xl:px-8">
      <GlobalSentimentHeader />
      <GlobalSentimentStats />
      <GlobalSentimentFilters />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <SentimentByRegion className="lg:col-span-7" />
        <SentimentMix className="lg:col-span-5" />
        <SentimentOverTime className="lg:col-span-6" />
        <SectorComparison className="lg:col-span-6" />
        <CrossPlatformSentiment className="lg:col-span-6" />
        <TopSentimentDrivers className="lg:col-span-6" />
      </div>

      <ShiftingNow />
      <SentimentCta />
    </div>
  );
}
