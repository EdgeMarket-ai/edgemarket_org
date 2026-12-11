import Card from "@/components/common/Card";
import { COMPARE_SIGNAL_KINDS, resolveCompareTopic } from "@/constants/compareSignals";
import { HISTORICAL_TIMELINES, HISTORICAL_TOPICS } from "@/constants/historicalIntelligence";
import DatedComparisonTable from "./DatedComparisonTable";
import SignalSummaryCard from "./SignalSummaryCard";

/**
 * The topic-specific part of Compare Signals. Reads `?topic=` itself, so the page renders it inside
 * <Suspense> and the rest of the page can still be prerendered (Cache Components / instant navigation).
 *
 * searchParams: the page's searchParams promise, passed down without awaiting.
 */
export default async function CompareSignalsContent({ searchParams }) {
  const topicId = resolveCompareTopic((await searchParams)?.topic);
  const topic = HISTORICAL_TOPICS[topicId];
  const timeline = HISTORICAL_TIMELINES[topicId];

  // Only the compared kinds (evidence steps stay on the timeline page), in date order.
  const rows = timeline.steps
    .filter((step) => COMPARE_SIGNAL_KINDS[step.kind])
    .map(({ id, date, kind, value }) => ({ id, date, kind, value }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const groups = Object.keys(COMPARE_SIGNAL_KINDS).map((kind) => ({
    kind,
    readings: rows.filter((row) => row.kind === kind),
  }));

  return (
    <>
      <SignalSummaryCard title={timeline.title} groups={groups} />
      <DatedComparisonTable topic={topic} rows={rows} />
    </>
  );
}

/** Placeholder with the same footprint while the topic resolves. */
export function CompareSignalsSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-4">
      <Card hover={false} className="animate-pulse sm:p-6">
        <div className="h-3 w-40 rounded bg-bgSurface" />
        <div className="mt-3 h-8 w-2/3 rounded bg-bgSurface" />
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="h-56 rounded-xl bg-bgSurface/70" />
          <div className="h-56 rounded-xl bg-bgSurface/70" />
          <div className="h-56 rounded-xl bg-bgSurface/70" />
        </div>
      </Card>
      <div className="h-64 animate-pulse rounded-xl bg-bgSurface/50" />
    </div>
  );
}
