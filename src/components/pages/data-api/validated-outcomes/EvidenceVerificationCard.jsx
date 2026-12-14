import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { VALIDATED_OUTCOMES_EVIDENCE } from "@/constants/dataApiValidatedOutcomes";

/**
 * "Evidence and verification": how an outcome can be checked, with one row per kind of evidence
 * (batch commitment, Merkle proof).
 */
export default function EvidenceVerificationCard({ className = "" }) {
  const { title, description, illustration, items } = VALIDATED_OUTCOMES_EVIDENCE;

  return (
    <Card
      variant="neon"
      tone="blue"
      size="lg"
      hover={false}
      aria-labelledby="evidence-verification-title"
      className={`sm:p-6 ${className}`}
    >
      <div className="flex items-center gap-3">
        <Illustration name={illustration} tone="blue" glyph size={44} className="-ml-1 h-11 w-11" />
        <h2 id="evidence-verification-title" className="font-fontPrimary text-2xl font-bold text-textPrimary">
          {title}
        </h2>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-textPrimary/85 sm:text-base">{description}</p>

      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <Card hover={false} className="flex items-center gap-4">
              <Illustration name={item.illustration} tone="blue" glyph size={40} className="h-10 w-10" />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-textPrimary sm:text-base">{item.title}</h3>
                <p className="mt-0.5 text-13 leading-relaxed text-textSecondary">{item.description}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </Card>
  );
}
