import ApiAccessSteps from "@/components/pages/data-api/ApiAccessSteps";
import DataApiHero from "@/components/pages/data-api/DataApiHero";
import DatasetsSection from "@/components/pages/data-api/DatasetsSection";
import ExampleResponseSection from "@/components/pages/data-api/ExampleResponseSection";

export const metadata = {
  title: "Data API | EdgeMarket",
  description:
    "Structured intelligence for research, analytics and AI: forecasts, validated outcomes, community signals and historical records.",
};

export default function DataApiPage() {
  return (
    <div className="space-y-10 px-4 pt-2 pb-10 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <DataApiHero />

      <DatasetsSection />
      <ExampleResponseSection />
      <ApiAccessSteps />
    </div>
  );
}
