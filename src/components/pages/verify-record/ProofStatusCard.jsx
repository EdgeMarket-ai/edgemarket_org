import { LuInfo } from "react-icons/lu";
import Card from "@/components/common/Card";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { TONES } from "@/constants/tones";
import { VERIFY_PROOF } from "@/constants/verifyRecord";

/**
 * Cryptographic verification status: whether a batch commitment and Merkle proof exist for the record,
 * plus a short explanation of what each one proves.
 */
export default function ProofStatusCard() {
  const StatusIcon = VERIFY_PROOF.icon;

  return (
    <Card hover={false} aria-labelledby="proof-status-title" className="sm:p-6">
      <SectionEyebrow>{VERIFY_PROOF.eyebrow}</SectionEyebrow>

      <div className="mt-4 flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accentPurple/15 text-accentPurple ring-1 ring-accentPurple/40">
          <StatusIcon className="h-7 w-7" aria-hidden="true" />
        </span>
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
        {VERIFY_PROOF.parts.map((part) => {
          const Icon = part.icon;
          return (
            <li key={part.id}>
              <Card hover={false} className="flex h-full items-center gap-4 sm:px-6 sm:py-5">
                <Icon className="h-9 w-9 shrink-0 text-accentBlue" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-textPrimary sm:text-base">{part.label}</h3>
                  <p className={`mt-1.5 inline-flex rounded-lg border px-3.5 py-1 text-sm ${TONES.muted.badge}`}>
                    {VERIFY_PROOF.missingLabel}
                  </p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex items-start gap-4 rounded-xl border border-accentBlue/40 bg-accentBlue/5 px-4 py-4 sm:px-6">
        <LuInfo className="mt-0.5 h-6 w-6 shrink-0 text-accentBlue" aria-hidden="true" />
        <p className="text-13 leading-relaxed text-textPrimary/90 sm:text-sm">{VERIFY_PROOF.note}</p>
      </div>
    </Card>
  );
}
