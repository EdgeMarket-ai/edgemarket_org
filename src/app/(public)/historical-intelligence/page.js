import { LuInfo } from "react-icons/lu";
import CtaBanner from "@/components/common/CtaBanner";
import PageHero from "@/components/common/PageHero";
import HistoricalActionCards from "@/components/pages/historical-intelligence/HistoricalActionCards";
import HistoricalExplorer from "@/components/pages/historical-intelligence/HistoricalExplorer";
import {
  HISTORICAL_DATA_BADGE,
  HISTORICAL_DATA_CTA,
  HISTORICAL_HERO,
} from "@/constants/historicalIntelligence";

export const metadata = {
  title: "Historical Intelligence | EdgeMarket",
  description:
    "Track how forecasts and community sentiment changed over time, and see which outcomes were validated.",
};

export default function HistoricalIntelligencePage() {
  return (
    <div className="space-y-4 px-4 pt-2 pb-8 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <PageHero {...HISTORICAL_HERO}>
        <span
          title={HISTORICAL_DATA_BADGE.hint}
          className="inline-flex items-center gap-1.5 rounded-full border border-borderInput bg-bgSurface px-3 py-1 text-xs font-medium text-textSecondary"
        >
          {HISTORICAL_DATA_BADGE.label}
          <LuInfo className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">: {HISTORICAL_DATA_BADGE.hint}</span>
        </span>
      </PageHero>
      <HistoricalExplorer />
      <HistoricalActionCards />
      <CtaBanner {...HISTORICAL_DATA_CTA} />
    </div>
  );
}
