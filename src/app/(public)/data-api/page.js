import { LuArrowRight } from "react-icons/lu";
import Button from "@/components/common/Button";
import ApiAccessSteps from "@/components/pages/data-api/ApiAccessSteps";
import DataApiHero from "@/components/pages/data-api/DataApiHero";
import DatasetsSection from "@/components/pages/data-api/DatasetsSection";
import ExampleResponseSection from "@/components/pages/data-api/ExampleResponseSection";
import { DATA_API_HERO, DATA_API_HERO_ACTIONS } from "@/constants/dataApi";

export const metadata = {
  title: "Data API | EdgeMarket",
  description:
    "Structured intelligence for research, analytics and AI: forecasts, validated outcomes, community signals and historical records.",
};

export default function DataApiPage() {
  const { primary, secondary } = DATA_API_HERO_ACTIONS;

  return (
    <div className="space-y-10 px-4 pt-2 pb-10 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <DataApiHero titleId="data-api-title" {...DATA_API_HERO}>
        <Button href={primary.href} size="lg">
          <span>{primary.label}</span>
          <LuArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button href={secondary.href} variant="secondary" size="lg">
          {secondary.label}
        </Button>
      </DataApiHero>

      <DatasetsSection />
      <ExampleResponseSection />
      <ApiAccessSteps />
    </div>
  );
}
