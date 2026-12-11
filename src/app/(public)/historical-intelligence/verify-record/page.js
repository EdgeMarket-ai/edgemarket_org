import { LuLayers } from "react-icons/lu";
import CtaBanner from "@/components/common/CtaBanner";
import PageHero from "@/components/common/PageHero";
import IllustrativeDataBadge from "@/components/pages/historical-intelligence/IllustrativeDataBadge";
import ProofStatusCard from "@/components/pages/verify-record/ProofStatusCard";
import VerifyRecordPanel from "@/components/pages/verify-record/VerifyRecordPanel";
import { VerifyRecordArt } from "@/components/svg/VerifyRecordArt";
import { HISTORICAL_BACK_LINK } from "@/constants/historicalIntelligence";
import { VERIFY_DATA_CTA, VERIFY_HERO } from "@/constants/verifyRecord";

export const metadata = {
  title: "Verify a Record | EdgeMarket",
  description:
    "Check whether a historical intelligence record is included in a published commitment.",
};

export default function VerifyRecordPage() {
  return (
    <div className="space-y-4 px-4 pt-2 pb-8 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <PageHero
        {...VERIFY_HERO}
        backLink={HISTORICAL_BACK_LINK}
        art={<VerifyRecordArt className="h-auto w-full" />}
      >
        <IllustrativeDataBadge />
      </PageHero>

      <VerifyRecordPanel />
      <ProofStatusCard />
      <CtaBanner
        {...VERIFY_DATA_CTA}
        icon={<LuLayers className="h-10 w-10 text-accentBlue" aria-hidden="true" />}
      />
    </div>
  );
}
