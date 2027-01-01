import { LuBadgeCheck, LuChevronRight, LuInfo } from "react-icons/lu";
import Sparkline from "@/components/charts/Sparkline";
import Badge from "@/components/common/Badge";
import DeltaValue from "@/components/common/DeltaValue";
import {
  CATEGORY_BADGE_TONES,
  RANKING_ENTITIES,
} from "@/constants/intelligenceRankings";
import { TONES } from "@/constants/tones";

const MEDAL_STYLES = {
  1: "bg-accentGold text-white shadow-[0_0_10px_rgba(245,158,11,0.5)]",
  2: "bg-slate-400 text-slate-950",
  3: "bg-amber-700 text-white",
};

function EntityAvatar({ entity }) {
  const Icon = entity.icon;
  const tone = TONES[entity.tone] || TONES.blue;
  return (
    <span
      aria-hidden="true"
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ring-1 ${tone.ring}`}
    >
      <Icon className="h-4 w-4" />
    </span>
  );
}

function RankChange({ value }) {
  if (!value) {
    return <span className="text-textSecondary">—</span>;
  }
  return (
    <DeltaValue
      value={Math.abs(value)}
      trend={value > 0 ? "up" : "down"}
      tone={value > 0 ? "verify" : "danger"}
      className="gap-1 text-xs"
    />
  );
}

function renderCell(column, row) {
  const value = row[column.key];
  switch (column.format) {
    case "category":
      return (
        <Badge variant={CATEGORY_BADGE_TONES[value] || "blue"} className="px-2.5 py-0.5 text-[11px] font-medium">
          {value}
        </Badge>
      );
    case "count":
      return <span className="font-medium tabular-nums text-textPrimary">{value.toLocaleString("en-US")}</span>;
    case "percent":
      return <span className="font-bold tabular-nums text-badgeVerify">{value}%</span>;
    case "plainPercent":
      return <span className="tabular-nums text-textPrimary">{value}%</span>;
    case "decimal":
      return <span className="tabular-nums text-textPrimary">{value.toFixed(2)}</span>;
    case "sparkline":
      return (
        <Sparkline
          data={value}
          tone={row.trendTone || "verify"}
          showArea={false}
          glow
          showPeakDots
          className="mx-auto h-6 w-20"
        />
      );
    default:
      return <span className="text-xs text-textSecondary">{value}</span>;
  }
}

/**
 * Framed leaderboard table with rank medals, verified contributor badges, category pills, and 30d sparklines.
 */
export default function RankingTable({ caption, entityHeader, columns = [], rows = [], emptyLabel }) {
  return (
    <div className="edge-scrollbar-hidden relative overflow-x-auto rounded-xl border border-borderPrimary">
      <table className="w-full min-w-4xl border-collapse text-xs sm:text-13">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-bgSurface/60 text-11 text-textSecondary">
          <tr className="border-b border-borderPrimary">
            <th scope="col" className="w-12 py-2.5 pr-2 pl-4 text-left font-medium">#</th>
            <th scope="col" className="px-3 py-2.5 text-left font-medium">{entityHeader}</th>
            {columns.map((column) => (
              <th key={column.key} scope="col" className="px-3 py-2.5 text-center font-medium whitespace-nowrap">
                <span className="inline-flex items-center gap-1">
                  {column.header}
                  {column.info && (
                    <LuInfo aria-label={column.info} title={column.info} className="h-3 w-3 text-textPlaceholder" />
                  )}
                </span>
              </th>
            ))}
            <th scope="col" className="w-16 py-2.5 pr-2 pl-3 text-center font-medium">
              <span className="sr-only">Rank Change</span>
            </th>
            <th scope="col" className="w-8 py-2.5 pr-3">
              <span className="sr-only">Open</span>
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-borderPrimary/70">
          {rows.map((row) => {
            const entity = RANKING_ENTITIES[row.entity];
            const medalClass = MEDAL_STYLES[row.rank];
            return (
              <tr key={row.id} className="transition-colors hover:bg-bgSurface/40">
                <td className="py-2.5 pr-2 pl-4 font-fontPrimary font-bold tabular-nums text-textPrimary">
                  {medalClass ? (
                    <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${medalClass}`}>
                      {row.rank}
                    </span>
                  ) : (
                    <span className="pl-1.5 text-textSecondary">{row.rank}</span>
                  )}
                </td>

                <th scope="row" className="px-3 py-2.5 text-left font-normal">
                  <span className="flex items-center gap-2.5">
                    <EntityAvatar entity={entity} />
                    <span className="font-fontPrimary font-semibold whitespace-nowrap text-textPrimary">
                      {entity.name}
                    </span>
                    <LuBadgeCheck aria-label="Verified" className="h-4 w-4 shrink-0 text-accentBlue" />
                  </span>
                </th>

                {columns.map((column) => (
                  <td key={column.key} className="px-3 py-2.5 text-center whitespace-nowrap">
                    {renderCell(column, row)}
                  </td>
                ))}

                <td className="py-2.5 pr-2 pl-3 text-center whitespace-nowrap">
                  <RankChange value={row.rankChange} />
                </td>

                <td className="py-2.5 pr-3 text-right">
                  <LuChevronRight aria-hidden="true" className="ml-auto h-4 w-4 text-textSecondary" />
                </td>
              </tr>
            );
          })}

          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length + 4} className="py-10 text-center text-13 text-textSecondary">
                {emptyLabel}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
