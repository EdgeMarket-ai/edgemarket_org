import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { TONES } from "@/constants/tones";
import { VERIFY_PROOF } from "@/constants/verifyRecord";

/**
 * Cryptographic verification status: whether a batch commitment and Merkle proof exist for the record,
 * plus a short explanation of what each one proves.
 */
export default function ProofStatusCard() {
  return (
    <Card hover={false} aria-labelledby="proof-status-title" className="sm:p-6">
      <SectionEyebrow>{VERIFY_PROOF.eyebrow}</SectionEyebrow>

      <div className="mt-4 flex items-center gap-4">
        <Illustration
          name={VERIFY_PROOF.illustration.name}
          tone={VERIFY_PROOF.illustration.tone}
          size={72}
          className="-m-2 h-18 w-18"
        />
        <div className="min-w-0">
          <h2
            id="proof-status-title"
            className="font-fontPrimary text-2xl font-semibold text-textPrimary sm:text-3xl"
          >
            {VERIFY_PROOF.title}
          </h2>
          <p className="mt-1 text-sm text-textSecondary sm:text-base">{VERIFY_PROOF.description}</p>
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {VERIFY_PROOF.parts.map((part) => (
          <li key={part.id}>
            <Card hover={false} className="flex h-full items-center gap-4 sm:px-6 sm:py-5">
              <Illustration name={part.illustration} size={52} className="-m-2 h-13 w-13" />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-textPrimary sm:text-base">{part.label}</h3>
                <p className={`mt-1.5 inline-flex rounded-lg border px-3.5 py-1 text-sm ${TONES.muted.badge}`}>
                  {VERIFY_PROOF.missingLabel}
                </p>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-start gap-4 rounded-xl border border-accentBlue/40 bg-accentBlue/5 px-4 py-4 sm:px-6">
        <Illustration name="info" size={40} className="-my-1.5 -ml-1.5 h-10 w-10" />
        <p className="text-13 leading-relaxed text-textPrimary/90 sm:text-sm">{VERIFY_PROOF.note}</p>
      </div>
    </Card>
  );
}
