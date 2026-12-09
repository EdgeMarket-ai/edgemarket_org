import { LuBox } from "react-icons/lu";
import CtaBanner from "@/components/common/CtaBanner";
import { OVERVIEW_CTA } from "@/constants/overview";

/**
 * Closing partner banner for the overview page, led by a glowing cube mark.
 */
export default function OverviewCta() {
  return (
    <CtaBanner
      {...OVERVIEW_CTA}
      icon={
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accentPurple/10 text-accentBlue ring-1 ring-accentPurple/40 shadow-lg shadow-accentPurple/20">
          <LuBox className="h-7 w-7" aria-hidden="true" />
        </span>
      }
    />
  );
}
