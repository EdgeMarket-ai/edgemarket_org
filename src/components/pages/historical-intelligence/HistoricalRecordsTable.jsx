import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import {
  HISTORICAL_RECORD_TYPES,
  HISTORICAL_RECORDS_TABLE,
  HISTORICAL_TOPICS,
} from "@/constants/historicalIntelligence";
import { TONES } from "@/constants/tones";
import { formatIsoDate } from "@/utils/dates";

const { columns } = HISTORICAL_RECORDS_TABLE;
const HEADER_CELL = "py-3 text-left text-13 font-medium whitespace-nowrap text-textSecondary";

/** Small outline icon + label pair used for the topic and record type cells. */
function IconLabel({ icon: Icon, tone, label }) {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap">
      <Icon className={`h-5 w-5 shrink-0 ${(TONES[tone] || TONES.blue).text}`} aria-hidden="true" />
      <span className="text-13 text-textPrimary">{label}</span>
    </span>
  );
}

/**
 * Framed table of historical records: date, topic, record type, the recorded result (as a chip in the
 * record type's tone) and a link through to the page for that kind of intelligence.
 * Scrolls sideways on narrow screens instead of squashing the columns.
 *
 * records: [{ id, date (ISO), topic, type, result }]
 */
export default function HistoricalRecordsTable({ records = [] }) {
  return (
    // `relative` keeps the absolutely positioned sr-only text inside the scroll box; without it that text
    // escapes the overflow clip and widens the whole page on phones.
    <div className="edge-scrollbar-hidden relative overflow-x-auto rounded-xl border border-borderPrimary bg-bgSecondary/70">
      <table className="w-full min-w-2xl border-collapse">
        <caption className="sr-only">{HISTORICAL_RECORDS_TABLE.caption}</caption>
        <thead className="bg-bgSurface/60">
          <tr className="border-b border-borderPrimary">
            <th scope="col" className={`pr-3 pl-4 sm:pl-5 ${HEADER_CELL}`}>{columns.date}</th>
            <th scope="col" className={`px-3 ${HEADER_CELL}`}>{columns.topic}</th>
            <th scope="col" className={`px-3 ${HEADER_CELL}`}>{columns.type}</th>
            <th scope="col" className={`px-3 ${HEADER_CELL}`}>{columns.result}</th>
            <th scope="col" className="w-14 pr-4 sm:pr-5">
              <span className="sr-only">{HISTORICAL_RECORDS_TABLE.openLabel}</span>
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-borderPrimary/70">
          {records.map((record) => {
            const topic = HISTORICAL_TOPICS[record.topic];
            const type = HISTORICAL_RECORD_TYPES[record.type];
            const chipTone = TONES[type.tone] || TONES.blue;
            const date = formatIsoDate(record.date);

            return (
              <tr key={record.id} className="transition-colors hover:bg-bgSurface/40">
                <td className="py-3.5 pr-3 pl-4 text-13 whitespace-nowrap text-textPrimary sm:pl-5">
                  <time dateTime={record.date}>{date}</time>
                </td>
                <td className="px-3 py-3.5">
                  <IconLabel icon={topic.icon} tone={topic.tone} label={topic.label} />
                </td>
                <td className="px-3 py-3.5">
                  <IconLabel icon={type.icon} tone={type.tone} label={type.label} />
                </td>
                <td className="px-3 py-3.5">
                  <span
                    className={`inline-flex items-center rounded-md border px-2.5 py-1 text-13 font-medium whitespace-nowrap ${chipTone.badge}`}
                  >
                    {record.result}
                  </span>
                </td>
                <td className="py-3.5 pr-4 text-right sm:pr-5">
                  <Link
                    href={type.href}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-textSecondary transition-colors hover:bg-bgSurface hover:text-textPrimary"
                  >
                    <LuArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                    <span className="sr-only">
                      {HISTORICAL_RECORDS_TABLE.openLabel}: {type.label}, {topic.label}, {date}
                    </span>
                  </Link>
                </td>
              </tr>
            );
          })}
          {records.length === 0 && (
            <tr>
              <td colSpan={5} className="py-10 text-center text-13 text-textSecondary">
                {HISTORICAL_RECORDS_TABLE.emptyLabel}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
