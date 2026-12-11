import CtaBanner from "@/components/common/CtaBanner";
import Illustration from "@/components/common/Illustration";
import { OVERVIEW_CTA } from "@/constants/overview";

/**
 * Closing partner banner for the overview page, led by a glowing cube illustration.
 */
export default function OverviewCta() {
  return (
    <CtaBanner
      {...OVERVIEW_CTA}
      icon={<Illustration name="cube" tone="purple" size={80} className="-m-3 h-20 w-20" />}
    />
  );
}
