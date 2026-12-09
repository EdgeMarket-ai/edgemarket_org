import CtaBanner from "@/components/common/CtaBanner";
import { PARTNER_CTA } from "@/constants/home";

/**
 * Closing call-to-action banner with a decorative dotted wave.
 */
export default function PartnerCta() {
  return (
    <section className="px-6 pt-4 pb-2 sm:px-8 lg:px-12">
      <CtaBanner {...PARTNER_CTA} />
    </section>
  );
}
