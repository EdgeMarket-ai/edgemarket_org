import { Suspense } from "react";
import { LuInfo, LuShieldCheck } from "react-icons/lu";
import CtaBanner from "@/components/common/CtaBanner";
import PageHero from "@/components/common/PageHero";
import CompareSignalsContent, {
  CompareSignalsSkeleton,
} from "@/components/pages/compare-signals/CompareSignalsContent";
import SignalNote from "@/components/pages/compare-signals/SignalNote";
import { COMPARE_BACK_LINK, COMPARE_HERO, COMPARE_VERIFY_CTA } from "@/constants/compareSignals";
import { HISTORICAL_DATA_BADGE } from "@/constants/historicalIntelligence";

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
      <PageHero {...COMPARE_HERO} backLink={COMPARE_BACK_LINK}>
        <span
          title={HISTORICAL_DATA_BADGE.hint}
          className="inline-flex items-center gap-1.5 rounded-full border border-borderInput bg-bgSurface px-3 py-1 text-xs font-medium text-textSecondary"
        >
          {HISTORICAL_DATA_BADGE.label}
          <LuInfo className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">: {HISTORICAL_DATA_BADGE.hint}</span>
        </span>
      </PageHero>

      <Suspense fallback={<CompareSignalsSkeleton />}>
        <CompareSignalsContent searchParams={searchParams} />
      </Suspense>

      <SignalNote />
      <CtaBanner
        {...COMPARE_VERIFY_CTA}
        icon={<LuShieldCheck className="h-10 w-10 text-badgeVerify" aria-hidden="true" />}
      />
    </div>
  );
}
