import Image from "next/image";
import Card from "@/components/common/Card";
import IllustrativeDataBadge from "@/components/pages/historical-intelligence/IllustrativeDataBadge";
import { DATA_API_EXAMPLE, DATA_API_VERIFICATION } from "@/constants/dataApi";
import JsonExampleCard from "./JsonExampleCard";
import SectionTitle from "./SectionTitle";

/**
 * "Example response": a sample API record as highlighted JSON with a copy action, beside a card on how
 * records can be verified.
 */
export default function ExampleResponseSection() {
  const { image } = DATA_API_VERIFICATION;

  return (
    <section aria-labelledby="example-response-title">
      <SectionTitle id="example-response-title" title={DATA_API_EXAMPLE.title}>
        <IllustrativeDataBadge label={DATA_API_EXAMPLE.badge.label} hint={DATA_API_EXAMPLE.badge.hint} />
      </SectionTitle>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <JsonExampleCard response={DATA_API_EXAMPLE.response} className="lg:col-span-3" />

        <Card variant="neon" tone="indigo" size="lg" hover={false} className="flex flex-col lg:col-span-2">
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            draggable={false}
            className="pointer-events-none mx-auto -mt-2 h-auto w-52 select-none sm:w-60"
          />
          <h3 className="mt-1 font-fontPrimary text-2xl font-bold text-textPrimary">
            {DATA_API_VERIFICATION.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-textSecondary">{DATA_API_VERIFICATION.description}</p>
        </Card>
      </div>
    </section>
  );
}
