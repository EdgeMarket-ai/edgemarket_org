import { LuCircleCheck, LuCircleX, LuClock3, LuScale } from "react-icons/lu";
import { VALIDATION_STATUSES } from "@/constants/truthValidation";
import { TONES } from "@/constants/tones";

/** Full literals so Tailwind can detect them. */
const OUTCOME_PILL_CLASSES = {
  yes: "border-badgeVerify/30 bg-badgeVerify/15 text-badgeVerify",
  no: "border-danger/30 bg-danger/15 text-danger",
};

const RESULT_BOX_CLASSES = {
  yes: "bg-badgeVerify/10 text-badgeVerify",
  no: "bg-danger/10 text-danger",
};

const STATUS_ICONS = {
  validated: LuCircleCheck,
  "in-review": LuClock3,
  disputed: LuScale,
  rejected: LuCircleX,
};

/** Boxed Yes / No pill for the community's outcome call. */
export function OutcomePill({ value }) {
  return (
    <span
      className={`inline-flex min-w-14 justify-center rounded-lg border px-4 py-2 text-sm font-semibold capitalize ${
        OUTCOME_PILL_CLASSES[value] || OUTCOME_PILL_CLASSES.yes
      }`}
    >
      {value}
    </span>
  );
}

/** Final resolved answer in a soft filled box, with a small caption underneath. */
export function ResultValue({ value, caption }) {
  return (
    <span
      className={`inline-flex min-w-14 flex-col items-center rounded-lg px-3 py-1.5 leading-tight ${
        RESULT_BOX_CLASSES[value] || RESULT_BOX_CLASSES.yes
      }`}
    >
      <span className="text-sm font-semibold capitalize">{value}</span>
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
    <span className={`inline-flex items-center gap-2.5 rounded-lg border px-3.5 py-2 ${tone.badge}`}>
      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="flex flex-col leading-tight">
        <span className="text-13 font-semibold">{meta.label}</span>
        <span className="text-11 text-textSecondary">{meta.caption}</span>
      </span>
    </span>
  );
}
