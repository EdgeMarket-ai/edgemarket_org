import { LuCircleCheck, LuClock3, LuScale, LuCircleX } from "react-icons/lu";
import { VALIDATION_STATUSES } from "@/constants/truthValidation";
import { TONES } from "@/constants/tones";

const ANSWER_TONES = { yes: "verify", no: "danger" };
const STATUS_ICONS = {
  validated: LuCircleCheck,
  "in-review": LuClock3,
  disputed: LuScale,
  rejected: LuCircleX,
};

/** Boxed Yes / No pill for the community's outcome call. */
export function OutcomePill({ value }) {
  const tone = TONES[ANSWER_TONES[value]] || TONES.blue;
  return (
    <span
      className={`inline-flex min-w-12 justify-center rounded-md border px-3 py-1.5 text-13 font-semibold capitalize ${tone.badge}`}
    >
      {value}
    </span>
  );
}

/** Final resolved answer with a small caption underneath. */
export function ResultValue({ value, caption }) {
  const tone = TONES[ANSWER_TONES[value]] || TONES.blue;
  return (
    <span className="inline-flex flex-col items-center leading-tight">
      <span className={`text-13 font-semibold capitalize ${tone.text}`}>{value}</span>
      {caption && <span className="text-11 text-textSecondary">{caption}</span>}
    </span>
  );
}

/** Status badge: icon + status label + caption (e.g. "Validated / On-chain"). */
export function ValidationStatusBadge({ status }) {
  const meta = VALIDATION_STATUSES[status] || VALIDATION_STATUSES.validated;
  const tone = TONES[meta.tone] || TONES.blue;
  const Icon = STATUS_ICONS[status] || LuCircleCheck;

  return (
    <span className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 ${tone.badge}`}>
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="flex flex-col leading-tight">
        <span className="text-11 font-semibold">{meta.label}</span>
        <span className="text-11 text-textSecondary">{meta.caption}</span>
      </span>
    </span>
  );
}
