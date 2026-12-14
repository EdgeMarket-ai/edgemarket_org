import Card from "@/components/common/Card";
import { DATA_API_DATASET_PAGE } from "@/constants/dataApi";
import SectionTitle from "./SectionTitle";

/**
 * "Response fields": each field of a dataset's API record as a code chip beside what it holds.
 *
 * fields: [{ name, description }]
 * header: optional { field, description } column headings shown above the rows.
 */
export default function ResponseFieldsSection({ fields = [], header }) {
  return (
    <section aria-labelledby="response-fields-title">
      <SectionTitle id="response-fields-title" title={DATA_API_DATASET_PAGE.responseFieldsTitle} />

      <Card variant="neon" tone="blue" hover={false} className="mt-5 sm:px-6 sm:py-2">
        {header && (
          <div
            aria-hidden="true"
            className="hidden gap-6 border-b border-borderInput/70 py-3 text-sm font-semibold text-textSecondary sm:grid sm:grid-cols-[15rem_1fr]"
          >
            <span>{header.field}</span>
            <span className="pl-6">{header.description}</span>
          </div>
        )}
        <dl className="divide-y divide-borderInput/70">
          {fields.map((field) => (
            <div key={field.name} className="grid gap-3 py-4 sm:grid-cols-[15rem_1fr] sm:items-center sm:gap-6">
              <dt>
                <code className="inline-flex rounded-lg border border-accentBlue/40 bg-accentBlue/10 px-3 py-1.5 font-fontMono text-sm font-semibold text-accentCyan">
                  {field.name}
                </code>
              </dt>
              <dd className="text-sm leading-relaxed text-textPrimary/90 sm:border-l sm:border-borderInput sm:py-1 sm:pl-6">
                {field.description}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  );
}
