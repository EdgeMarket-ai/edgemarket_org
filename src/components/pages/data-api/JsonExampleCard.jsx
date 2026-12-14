import Image from "next/image";
import Card from "@/components/common/Card";
import { DottedWave } from "@/components/svg/DottedWave";
import { DATA_API_EXAMPLE } from "@/constants/dataApi";
import CopyJsonButton from "./CopyJsonButton";

/** Strings are shown quoted, numbers and booleans as they are (as in real JSON). */
const formatValue = (value) => (typeof value === "string" ? `"${value}"` : String(value));

/**
 * Sample API record as highlighted JSON with a copy action, in a neon card with a band of light along its
 * bottom edge.
 *
 * response: flat object of the record's fields.
 * art:      optional { src, width, height } illustration shown to the right of the code from md up.
 */
export default function JsonExampleCard({ response, art, className = "" }) {
  const json = JSON.stringify(response, null, 2);
  const entries = Object.entries(response);

  return (
    <Card variant="neon" tone="blue" size="lg" hover={false} className={`relative overflow-hidden ${className}`}>
      <div
        className={`relative z-10 ${art ? "grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_13rem] lg:grid-cols-[minmax(0,1fr)_16rem]" : ""}`}
      >
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <p className="font-fontMono text-sm font-semibold tracking-wide text-textPrimary">
              {DATA_API_EXAMPLE.language}
            </p>
            <CopyJsonButton text={json} label={DATA_API_EXAMPLE.copyLabel} copiedLabel={DATA_API_EXAMPLE.copiedLabel} />
          </div>

          <pre className="edge-scrollbar-hidden mt-4 mb-6 overflow-x-auto rounded-xl border border-borderInput bg-bgPrimary/80 p-4 font-fontMono text-13 leading-7 text-textPrimary sm:p-5 sm:text-base sm:leading-8">
            <code>
              {"{\n"}
              {entries.map(([key, value], index) => (
                <span key={key}>
                  {"  "}
                  <span className="text-textPrimary">&quot;{key}&quot;</span>
                  <span className="text-textSecondary">: </span>
                  <span className="text-badgeVerify">{formatValue(value)}</span>
                  {index < entries.length - 1 ? "," : ""}
                  {"\n"}
                </span>
              ))}
              {"}"}
            </code>
          </pre>
        </div>
        {art && (
          <Image
            src={art.src}
            alt=""
            width={art.width}
            height={art.height}
            draggable={false}
            className="pointer-events-none hidden h-auto w-full select-none md:block"
          />
        )}
      </div>

      {/* Dotted wave and a band of light along the bottom edge. */}
      <DottedWave className="pointer-events-none absolute right-0 bottom-0 h-20 w-3/5 opacity-80" />
      <div aria-hidden="true" className="edge-bottom-light pointer-events-none absolute inset-x-0 bottom-0 h-16" />
    </Card>
  );
}
