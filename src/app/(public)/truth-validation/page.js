import OnChainTruthCard from "@/components/pages/truth-validation/OnChainTruthCard";
import RecentValidatedOutcomesCard from "@/components/pages/truth-validation/RecentValidatedOutcomesCard";
import TruthValidationCta from "@/components/pages/truth-validation/TruthValidationCta";
import TruthValidationHeader from "@/components/pages/truth-validation/TruthValidationHeader";
import TruthValidationStats from "@/components/pages/truth-validation/TruthValidationStats";
import ValidationActivityChart from "@/components/pages/truth-validation/ValidationActivityChart";
import ValidationByCategoryCard from "@/components/pages/truth-validation/ValidationByCategoryCard";
import ValidationProcessCard from "@/components/pages/truth-validation/ValidationProcessCard";
import ValidationSourcesCard from "@/components/pages/truth-validation/ValidationSourcesCard";

export const metadata = {
  title: "Truth Validation | EdgeMarket",
  description:
    "Community-validated outcomes, tamper-proof records and on-chain truth for a transparent and trusted intelligence layer.",
};

export default function TruthValidationPage() {
  return (
    <div className="space-y-4 px-4 pt-4 pb-8 sm:px-6 xl:px-8">
      <TruthValidationHeader />
      <TruthValidationStats />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <ValidationActivityChart className="lg:col-span-7 xl:col-span-8" />
        <ValidationSourcesCard className="lg:col-span-5 xl:col-span-4" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <RecentValidatedOutcomesCard className="lg:col-span-7" />
        <ValidationByCategoryCard className="lg:col-span-5" />
      </div>

      <ValidationProcessCard />
      <OnChainTruthCard />
      <TruthValidationCta />
    </div>
  );
}
