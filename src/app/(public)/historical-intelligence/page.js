import CtaBanner from "@/components/common/CtaBanner";
import PageHero from "@/components/common/PageHero";
import HistoricalActionCards from "@/components/pages/historical-intelligence/HistoricalActionCards";
import HistoricalExplorer from "@/components/pages/historical-intelligence/HistoricalExplorer";
import IllustrativeDataBadge from "@/components/pages/historical-intelligence/IllustrativeDataBadge";
import { HISTORICAL_DATA_CTA, HISTORICAL_HERO } from "@/constants/historicalIntelligence";

export const metadata = {
  title: "Historical Intelligence | EdgeMarket",
  description:
    "Track how forecasts and community sentiment changed over time, and see which outcomes were validated.",
};

export default function HistoricalIntelligencePage() {
  return (
    <div className="space-y-4 px-4 pt-2 pb-8 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <PageHero {...HISTORICAL_HERO}>
        <IllustrativeDataBadge />
      </PageHero>
      <HistoricalExplorer />
      <HistoricalActionCards />
      <CtaBanner {...HISTORICAL_DATA_CTA} />
    </div>
  );
}
