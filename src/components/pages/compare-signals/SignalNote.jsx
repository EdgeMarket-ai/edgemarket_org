import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { COMPARE_NOTE } from "@/constants/compareSignals";

/**
 * Reminder that forecast probability and positive vote share are different measures.
 */
export default function SignalNote() {
  return (
    <Card hover={false} className="flex items-start gap-4 ring-1 ring-accentBlue/30 sm:px-6 sm:py-5">
      <Illustration name="info" size={44} className="-my-1.5 -ml-1.5 h-11 w-11" />
      <div>
        <h2 className="font-fontPrimary text-base font-semibold text-textPrimary">{COMPARE_NOTE.title}</h2>
        <p className="mt-1 text-13 leading-relaxed text-textSecondary sm:text-sm">{COMPARE_NOTE.body}</p>
      </div>
    </Card>
  );
}
