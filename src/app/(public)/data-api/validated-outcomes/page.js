import { LuArrowRight } from "react-icons/lu";
import Button from "@/components/common/Button";
import DataApiHero from "@/components/pages/data-api/DataApiHero";
import JsonExampleCard from "@/components/pages/data-api/JsonExampleCard";
import OtherDatasetsSection from "@/components/pages/data-api/OtherDatasetsSection";
import ResponseFieldsSection from "@/components/pages/data-api/ResponseFieldsSection";
import SectionTitle from "@/components/pages/data-api/SectionTitle";
import DatasetOverviewCard from "@/components/pages/data-api/validated-outcomes/DatasetOverviewCard";
import EvidenceVerificationCard from "@/components/pages/data-api/validated-outcomes/EvidenceVerificationCard";
import IllustrativeDataBadge from "@/components/pages/historical-intelligence/IllustrativeDataBadge";
import { DATA_API_DATASET_PAGE, DATA_API_EXAMPLE } from "@/constants/dataApi";
import {
  VALIDATED_OUTCOMES_EXAMPLE_ART,
  VALIDATED_OUTCOMES_EXAMPLE_RESPONSE,
  VALIDATED_OUTCOMES_FIELDS_HEADER,
  VALIDATED_OUTCOMES_HERO,
  VALIDATED_OUTCOMES_RESPONSE_FIELDS,
} from "@/constants/dataApiValidatedOutcomes";

export const metadata = {
  title: "Validated Outcomes | Data API | EdgeMarket",
  description:
    "Validated outcome records from the EdgeMarket Data API: definitive, verified results for resolved events, with supporting evidence when available.",
};

export default function DataApiValidatedOutcomesPage() {
  const { backLink, requestAccess } = DATA_API_DATASET_PAGE;

  return (
    <div className="space-y-10 px-4 pt-2 pb-10 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <DataApiHero
        titleId="validated-outcomes-title"
        {...VALIDATED_OUTCOMES_HERO}
        backLink={backLink}
        imageMaxWidth={680}
        imageTuck={false}
        contained
      >
        <Button href={requestAccess.href} size="lg">
          <span>{requestAccess.label}</span>
          <LuArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </DataApiHero>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <DatasetOverviewCard />
        <EvidenceVerificationCard />
      </div>

      <section aria-labelledby="example-response-title">
        <SectionTitle id="example-response-title" title={DATA_API_EXAMPLE.title}>
          <IllustrativeDataBadge label={DATA_API_EXAMPLE.badge.label} hint={DATA_API_EXAMPLE.badge.hint} />
        </SectionTitle>
        <JsonExampleCard
          response={VALIDATED_OUTCOMES_EXAMPLE_RESPONSE}
          art={VALIDATED_OUTCOMES_EXAMPLE_ART}
          className="mt-5"
        />
      </section>

      <ResponseFieldsSection fields={VALIDATED_OUTCOMES_RESPONSE_FIELDS} header={VALIDATED_OUTCOMES_FIELDS_HEADER} />
      <OtherDatasetsSection currentId="validated-outcomes" />
    </div>
  );
}
