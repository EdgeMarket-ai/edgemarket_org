import Image from "next/image";
import Card from "@/components/common/Card";
import IllustrativeDataBadge from "@/components/pages/historical-intelligence/IllustrativeDataBadge";
import { DottedWave } from "@/components/svg/DottedWave";
import { DATA_API_EXAMPLE, DATA_API_VERIFICATION } from "@/constants/dataApi";
import CopyJsonButton from "./CopyJsonButton";
import SectionTitle from "./SectionTitle";

const json = JSON.stringify(DATA_API_EXAMPLE.response, null, 2);
const entries = Object.entries(DATA_API_EXAMPLE.response);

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
        <Card variant="neon" tone="blue" size="lg" hover={false} className="relative overflow-hidden lg:col-span-3">
          <div className="relative z-10 flex items-center justify-between gap-3">
            <p className="font-fontMono text-sm font-semibold tracking-wide text-textPrimary">
              {DATA_API_EXAMPLE.language}
            </p>
            <CopyJsonButton
              text={json}
              label={DATA_API_EXAMPLE.copyLabel}
              copiedLabel={DATA_API_EXAMPLE.copiedLabel}
            />
          </div>

          <pre className="edge-scrollbar-hidden relative z-10 mt-4 mb-6 overflow-x-auto rounded-xl border border-borderInput bg-bgPrimary/80 p-4 font-fontMono text-13 leading-7 text-textPrimary sm:p-5 sm:text-base sm:leading-8">
            <code>
              {"{\n"}
              {entries.map(([key, value], index) => (
                <span key={key}>
                  {"  "}
                  <span className="text-textPrimary">&quot;{key}&quot;</span>
                  <span className="text-textSecondary">: </span>
                  <span className="text-badgeVerify">&quot;{value}&quot;</span>
                  {index < entries.length - 1 ? "," : ""}
                  {"\n"}
                </span>
              ))}
              {"}"}
            </code>
          </pre>

          {/* Dotted wave and a band of light along the bottom edge. */}
          <DottedWave className="pointer-events-none absolute right-0 bottom-0 h-20 w-3/5 opacity-80" />
          <div aria-hidden="true" className="edge-bottom-light pointer-events-none absolute inset-x-0 bottom-0 h-16" />
        </Card>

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
