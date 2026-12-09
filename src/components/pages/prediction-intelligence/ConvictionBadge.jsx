import { CONVICTION_LABELS, CONVICTION_TONES } from "@/constants/predictionIntelligence";
import { TONES } from "@/constants/tones";

/**
 * Conviction level pill with its score out of 100 underneath.
 */
export default function ConvictionBadge({ level, score }) {
  const tone = TONES[CONVICTION_TONES[level]] || TONES.blue;

  return (
    <span
      className={`inline-flex min-w-16 flex-col items-center rounded-md border px-2 py-1 leading-tight ${tone.badge}`}
    >
      <span className="text-11 font-semibold">{CONVICTION_LABELS[level]}</span>
      <span className="text-11 text-textSecondary tabular-nums">{score}/100</span>
    </span>
  );
}
