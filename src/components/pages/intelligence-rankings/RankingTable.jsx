import DeltaValue from "@/components/common/DeltaValue";
import { RANKING_ENTITIES, RANKING_TABLE_LABELS } from "@/constants/intelligenceRankings";
import { TONES } from "@/constants/tones";

const HEADER_CELL = "py-3 text-11 font-semibold tracking-wider whitespace-nowrap text-textSecondary uppercase";

/** Metric cell renderers keyed by the column `format` set in the board config. */
const FORMATTERS = {
  count: (value) => value.toLocaleString("en-US"),
  percent: (value) => `${value}%`,
  decimal: (value) => value.toFixed(2),
  score: (value) => (
    <span className="inline-flex min-w-14 justify-center rounded-md border border-accentBlue/40 bg-accentBlue/10 px-2 py-1 text-13 font-semibold text-textPrimary">
      {value}%
    </span>
  ),
  text: (value) => <span className="text-13 font-medium">{value}</span>,
};

/** Rounded tile with the organisation's mark, tinted in its tone. */
function EntityAvatar({ entity }) {
  const Icon = entity.icon;
  const tone = TONES[entity.tone] || TONES.blue;
  return (
    <span
      aria-hidden="true"
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 ${tone.ring}`}
    >
      <Icon className="h-4.5 w-4.5" />
    </span>
  );
}

function RankChange({ value }) {
  if (!value) {
    return (
      <span className="text-textSecondary">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{RANKING_TABLE_LABELS.noChange}</span>
      </span>
    );
  }
  return (
    <DeltaValue
      value={Math.abs(value)}
      trend={value > 0 ? "up" : "down"}
      tone={value > 0 ? "verify" : "danger"}
      className="gap-1 text-sm"
    />
  );
}

/**
 * Framed leaderboard: rank, organisation, the board's metric columns and the rank change.
 * Scrolls sideways on narrow screens instead of squashing the columns.
 *
 * columns: [{ key, header, format }] — see RANKING_BOARDS in constants/intelligenceRankings.
 * rows:    [{ id, entity, rank, rankChange, [column.key]: value }]
 */
export default function RankingTable({ caption, entityHeader, columns = [], rows = [], emptyLabel }) {
  return (
    // `relative` keeps the absolutely positioned sr-only text inside the scroll box; without it that text
    // escapes the overflow clip and widens the whole page on phones.
    <div className="edge-scrollbar-hidden relative overflow-x-auto rounded-xl border border-borderPrimary">
      <table className="w-full min-w-2xl border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-bgSurface/60">
          <tr className="border-b border-borderPrimary">
            <th scope="col" className={`w-20 pr-3 pl-4 text-left sm:pl-5 ${HEADER_CELL}`}>
              {RANKING_TABLE_LABELS.rank}
            </th>
            <th scope="col" className={`px-3 text-left ${HEADER_CELL}`}>
              {entityHeader}
            </th>
            {columns.map((column) => (
              <th key={column.key} scope="col" className={`px-3 text-center ${HEADER_CELL}`}>
                {column.header}
              </th>
            ))}
            <th scope="col" className={`pr-4 pl-3 text-center sm:pr-5 ${HEADER_CELL}`}>
              {RANKING_TABLE_LABELS.rankChange}
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-borderPrimary/70">
          {rows.map((row) => {
            const entity = RANKING_ENTITIES[row.entity];
            return (
              <tr key={row.id} className="transition-colors hover:bg-bgSurface/40">
                <td className="py-3.5 pr-3 pl-4 font-fontPrimary text-base font-semibold tabular-nums text-textPrimary sm:pl-5">
                  {String(row.rank).padStart(2, "0")}
                </td>
                <th scope="row" className="px-3 py-3.5 text-left font-normal">
                  <span className="flex items-center gap-3">
                    <EntityAvatar entity={entity} />
                    <span className="font-fontPrimary text-sm font-semibold whitespace-nowrap text-textPrimary sm:text-base">
                      {entity.name}
                    </span>
                  </span>
                </th>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-3 py-3.5 text-center tabular-nums whitespace-nowrap text-textPrimary"
                  >
                    {FORMATTERS[column.format](row[column.key])}
                  </td>
                ))}
                <td className="py-3.5 pr-4 pl-3 text-center sm:pr-5">
                  <RankChange value={row.rankChange} />
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length + 3} className="py-10 text-center text-13 text-textSecondary">
                {emptyLabel}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
