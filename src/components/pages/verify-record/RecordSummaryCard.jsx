import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import IllustrativeDataBadge from "@/components/pages/historical-intelligence/IllustrativeDataBadge";
import { TONES } from "@/constants/tones";
import { VERIFY_SUMMARY } from "@/constants/verifyRecord";

/** Illustration + label + chip, one half of the summary strip. */
function SummaryFact({ fact, value, chipTone }) {
  return (
    <div className="flex items-center gap-4 py-4 sm:px-6 sm:py-5">
      <Illustration name={fact.illustration} tone={fact.tone} size={60} className="-m-2.5 h-15 w-15" />
      <div className="min-w-0">
        <p className="text-sm text-textSecondary">{fact.label}</p>
        <p
          className={`mt-1.5 inline-flex rounded-lg border px-3.5 py-1 text-sm font-semibold ${(TONES[chipTone] || TONES.blue).badge}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

/**
 * What the selected record says: its milestone, the validated outcome and the evidence it was checked against.
 *
 * record: { title, outcome, evidence }
 */
export default function RecordSummaryCard({ record }) {
  return (
    <Card hover={false} aria-labelledby="record-summary-title" className="sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionEyebrow>{VERIFY_SUMMARY.eyebrow}</SectionEyebrow>
        <IllustrativeDataBadge />
      </div>
      <h2
        id="record-summary-title"
        className="mt-2 font-fontPrimary text-2xl font-semibold text-textPrimary sm:text-3xl"
      >
        {record.title}
      </h2>
      <p className="mt-2 text-sm text-textSecondary sm:text-base">{VERIFY_SUMMARY.subtitle}</p>

      <div className="mt-5 grid grid-cols-1 divide-y divide-borderPrimary rounded-xl border border-borderPrimary bg-bgSurface/30 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-0">
        <SummaryFact
          fact={VERIFY_SUMMARY.outcome}
          value={`${record.outcome} ${VERIFY_SUMMARY.outcome.suffix}`}
          chipTone={VERIFY_SUMMARY.outcome.tone}
        />
        <SummaryFact fact={VERIFY_SUMMARY.evidence} value={record.evidence} chipTone="muted" />
      </div>
    </Card>
  );
}
