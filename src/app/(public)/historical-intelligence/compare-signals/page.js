import { Suspense } from "react";
import CtaBanner from "@/components/common/CtaBanner";
import Illustration from "@/components/common/Illustration";
import PageHero from "@/components/common/PageHero";
import CompareSignalsContent, {
  CompareSignalsSkeleton,
} from "@/components/pages/compare-signals/CompareSignalsContent";
import SignalNote from "@/components/pages/compare-signals/SignalNote";
import IllustrativeDataBadge from "@/components/pages/historical-intelligence/IllustrativeDataBadge";
import { COMPARE_HERO, COMPARE_VERIFY_CTA } from "@/constants/compareSignals";
import { HISTORICAL_BACK_LINK } from "@/constants/historicalIntelligence";

export const metadata = {
  title: "Compare Signals | EdgeMarket",
  description:
    "Compare forecast probability, community sentiment and validated outcomes for the same historical topic.",
};

/**
 * Side-by-side view of one topic's signals. `?topic=<id>` picks the topic (defaults to the featured one);
 * only the topic-specific section waits on it, so the rest of the page stays prerendered.
 */
export default function CompareSignalsPage({ searchParams }) {
  return (
    <div className="space-y-4 px-4 pt-2 pb-8 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <PageHero {...COMPARE_HERO} backLink={HISTORICAL_BACK_LINK}>
        <IllustrativeDataBadge />
      </PageHero>

      <Suspense fallback={<CompareSignalsSkeleton />}>
        <CompareSignalsContent searchParams={searchParams} />
      </Suspense>

      <SignalNote />
      <CtaBanner
        {...COMPARE_VERIFY_CTA}
        icon={<Illustration name="shield" tone="verify" size={72} className="-m-3 h-18 w-18" />}
      />
    </div>
  );
}
