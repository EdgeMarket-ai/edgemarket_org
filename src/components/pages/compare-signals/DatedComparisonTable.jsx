import { COMPARE_SIGNAL_KINDS, COMPARE_TABLE } from "@/constants/compareSignals";
import { TONES } from "@/constants/tones";
import { formatIsoDate } from "@/utils/dates";

const { columns } = COMPARE_TABLE;
const HEADER_CELL = "py-3 text-left text-13 font-medium whitespace-nowrap text-textSecondary";

/** Outline icon + label pair for the topic and signal type cells. */
function IconLabel({ icon: Icon, tone, label }) {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap">
      <Icon className={`h-5 w-5 shrink-0 ${(TONES[tone] || TONES.blue).text}`} aria-hidden="true" />
      <span className="text-13 text-textPrimary">{label}</span>
    </span>
  );
}

/**
 * Every reading for the topic in date order, so the signals can be read against each other over time.
 * Scrolls sideways on narrow screens instead of squashing the columns.
 *
 * topic: { label, icon, tone }
 * rows:  [{ id, date (ISO), kind, value }]
 */
export default function DatedComparisonTable({ topic, rows = [] }) {
  return (
    <section aria-labelledby="dated-comparison-title" className="space-y-3 pt-2">
      <h2
        id="dated-comparison-title"
        className="font-fontPrimary text-xl font-semibold text-textPrimary sm:text-2xl"
      >
        {COMPARE_TABLE.title}
      </h2>

      <div className="edge-scrollbar-hidden relative overflow-x-auto rounded-xl border border-borderPrimary bg-bgSecondary/70">
        <table className="w-full min-w-2xl border-collapse">
          <caption className="sr-only">{COMPARE_TABLE.caption}</caption>
          <thead className="bg-bgSurface/60">
            <tr className="border-b border-borderPrimary">
              <th scope="col" className={`pr-3 pl-4 sm:pl-5 ${HEADER_CELL}`}>{columns.date}</th>
              <th scope="col" className={`px-3 ${HEADER_CELL}`}>{columns.topic}</th>
              <th scope="col" className={`px-3 ${HEADER_CELL}`}>{columns.signal}</th>
              <th scope="col" className={`pr-4 pl-3 sm:pr-5 ${HEADER_CELL}`}>{columns.result}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderPrimary/70">
            {rows.map((row) => {
              const kind = COMPARE_SIGNAL_KINDS[row.kind];
              return (
                <tr key={row.id} className="transition-colors hover:bg-bgSurface/40">
                  <td className="py-3.5 pr-3 pl-4 text-13 whitespace-nowrap text-textPrimary sm:pl-5">
                    <time dateTime={row.date}>{formatIsoDate(row.date)}</time>
                  </td>
                  <td className="px-3 py-3.5">
                    <IconLabel icon={topic.icon} tone={topic.tone} label={topic.label} />
                  </td>
                  <td className="px-3 py-3.5">
                    <IconLabel icon={kind.icon} tone={kind.tone} label={kind.recordLabel} />
                  </td>
                  <td className="py-3.5 pr-4 pl-3 sm:pr-5">
                    <span
                      className={`inline-flex items-center rounded-md border px-2.5 py-1 text-13 font-medium whitespace-nowrap ${(TONES[kind.tone] || TONES.blue).badge}`}
                    >
                      {row.value}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
