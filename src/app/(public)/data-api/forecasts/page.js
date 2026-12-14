import { LuArrowRight } from "react-icons/lu";
import Button from "@/components/common/Button";
import Illustration from "@/components/common/Illustration";
import DataApiHero from "@/components/pages/data-api/DataApiHero";
import ForecastSnapshot from "@/components/pages/data-api/forecasts/ForecastSnapshot";
import JsonExampleCard from "@/components/pages/data-api/JsonExampleCard";
import OtherDatasetsSection from "@/components/pages/data-api/OtherDatasetsSection";
import ResponseFieldsSection from "@/components/pages/data-api/ResponseFieldsSection";
import SectionTitle from "@/components/pages/data-api/SectionTitle";
import IllustrativeDataBadge from "@/components/pages/historical-intelligence/IllustrativeDataBadge";
import { DATA_API_DATASET_PAGE, DATA_API_EXAMPLE } from "@/constants/dataApi";
import {
  FORECAST_EXAMPLE_RESPONSE,
  FORECAST_RESPONSE_FIELDS,
  FORECASTS_HERO,
} from "@/constants/dataApiForecasts";

export const metadata = {
  title: "Forecasts | Data API | EdgeMarket",
  description:
    "Forecast records from the EdgeMarket Data API: probabilities and conviction for future events, expressed as a likelihood from 0 to 1.",
};

export default function DataApiForecastsPage() {
  const { backLink, requestAccess } = DATA_API_DATASET_PAGE;

  return (
    <div className="space-y-10 px-4 pt-2 pb-10 sm:px-6 sm:pt-3 lg:px-6 xl:px-8">
      <DataApiHero
        titleId="forecasts-title"
        {...FORECASTS_HERO}
        backLink={backLink}
        titleIcon={<Illustration name="chart-solid" tone="blue" glyph size={56} className="h-11 w-11 sm:h-14 sm:w-14" />}
        imageMaxWidth={600}
        imageTuck={false}
        contained
      >
        <Button href={requestAccess.href} size="lg">
          <span>{requestAccess.label}</span>
          <LuArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </DataApiHero>

      <ForecastSnapshot />

      <section aria-labelledby="example-response-title">
        <SectionTitle id="example-response-title" title={DATA_API_EXAMPLE.title}>
          <IllustrativeDataBadge label={DATA_API_EXAMPLE.badge.label} hint={DATA_API_EXAMPLE.badge.hint} />
        </SectionTitle>
        <JsonExampleCard response={FORECAST_EXAMPLE_RESPONSE} className="mt-5" />
      </section>

      <ResponseFieldsSection fields={FORECAST_RESPONSE_FIELDS} />
      <OtherDatasetsSection currentId="forecasts" />
    </div>
  );
}
