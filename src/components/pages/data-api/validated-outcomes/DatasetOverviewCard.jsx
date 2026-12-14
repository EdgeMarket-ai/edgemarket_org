import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { DottedWave } from "@/components/svg/DottedWave";
import { VALIDATED_OUTCOMES_OVERVIEW } from "@/constants/dataApiValidatedOutcomes";

/**
 * "Dataset overview": what the Validated Outcomes dataset holds, in a green neon card with a dotted wave
 * along its bottom edge.
 */
export default function DatasetOverviewCard({ className = "" }) {
  return (
    <Card
      variant="neon"
      tone="verify"
      size="lg"
      hover={false}
      aria-labelledby="dataset-overview-title"
      className={`relative overflow-hidden sm:p-6 ${className}`}
    >
      <div className="relative z-10">
        <Illustration name="shield" tone="verify" glyph size={48} className="-ml-1 h-12 w-12" />
        <h2 id="dataset-overview-title" className="mt-4 font-fontPrimary text-2xl font-bold text-textPrimary">
          {VALIDATED_OUTCOMES_OVERVIEW.title}
        </h2>
        <p className="mt-3 max-w-md pb-14 text-sm leading-relaxed text-textPrimary/85 sm:text-base">
          {VALIDATED_OUTCOMES_OVERVIEW.description}
        </p>
      </div>
      <DottedWave
        color="var(--badge-verify)"
        className="pointer-events-none absolute right-0 bottom-0 h-24 w-3/4 opacity-90"
      />
    </Card>
  );
}
