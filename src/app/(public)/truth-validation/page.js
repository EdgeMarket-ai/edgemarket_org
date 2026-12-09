import PageHero from "@/components/common/PageHero";
import SectionTabsBar from "@/components/common/SectionTabsBar";
import StatTiles from "@/components/common/StatTiles";
// import AverageValidationTimeCard from "@/components/pages/truth-validation/AverageValidationTimeCard";
// import HowValidationWorksCard from "@/components/pages/truth-validation/HowValidationWorksCard";
import OutcomesPanel from "@/components/pages/truth-validation/OutcomesPanel";
// import OutcomeTypesCard from "@/components/pages/truth-validation/OutcomeTypesCard";
// import ValidationActivityCard from "@/components/pages/truth-validation/ValidationActivityCard";
// import ValidationPrinciplesCard from "@/components/pages/truth-validation/ValidationPrinciplesCard";
// import ValidationStatusCard from "@/components/pages/truth-validation/ValidationStatusCard";
import {
  TRUTH_FILTERS_LABEL,
  TRUTH_HERO,
  TRUTH_STAT_CAPTION,
  TRUTH_STAT_ICON_MAP,
  TRUTH_STATS,
  TRUTH_TABS,
} from "@/constants/truthValidation";

export const metadata = {
  title: "Truth Validation | EdgeMarket",
  description:
    "Explore validated outcomes across Web3. Community validators review evidence, reach consensus and lock the truth on-chain.",
};

export default function TruthValidationPage() {
  return (
    <div className="space-y-4 px-4 pt-6 pb-8 sm:px-6 lg:px-6 xl:px-8">
      <PageHero {...TRUTH_HERO} />
      <StatTiles
        items={TRUTH_STATS}
        iconMap={TRUTH_STAT_ICON_MAP}
        caption={TRUTH_STAT_CAPTION}
        iconVariant="orb"
      />
      <SectionTabsBar
        tabs={TRUTH_TABS}
        filtersLabel={TRUTH_FILTERS_LABEL}
        ariaLabel="Truth validation sections"
      />
      <OutcomesPanel />

      {/* <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-10">
        <div className="flex flex-col gap-4 2xl:col-span-3">
          <ValidationStatusCard />
          <OutcomeTypesCard className="flex-1" />
        </div>
        <ValidationActivityCard className="md:order-last md:col-span-2 xl:order-none xl:col-span-1 2xl:col-span-4" />
        <AverageValidationTimeCard className="2xl:col-span-3" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <HowValidationWorksCard className="xl:col-span-2" />
        <ValidationPrinciplesCard />
      </div> */}
    </div>
  );
}
