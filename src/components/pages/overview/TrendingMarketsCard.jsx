import { LuChartColumn } from "react-icons/lu";
import ProgressBar from "@/components/charts/ProgressBar";
import DataTable from "@/components/common/DataTable";
import DeltaValue from "@/components/common/DeltaValue";
import { TRENDING_MARKETS } from "@/constants/overview";
import DashboardPanel from "@/components/common/DashboardPanel";

const { columns } = TRENDING_MARKETS;

const tableColumns = [
  {
    key: "rank",
    header: columns.rank,
    className: "w-6 pr-2 text-textSecondary",
    render: (_, index) => index + 1,
  },
  {
    key: "market",
    header: columns.market,
    className: "pr-3 leading-snug text-textPrimary",
  },
  {
    key: "conviction",
    header: columns.conviction,
    className: "w-16 pr-3",
    render: (row) => (
      <div className="flex flex-col gap-1.5">
        <span className="text-11 tabular-nums text-textSecondary">{row.conviction}%</span>
        <ProgressBar value={row.conviction} tone="verify" size="xs" label={`${row.conviction}% conviction`} />
      </div>
    ),
  },
  {
    key: "activity",
    header: columns.activity,
    align: "right",
    className: "whitespace-nowrap",
    render: (row) => (
      <span className="inline-flex items-center gap-2">
        <span className="tabular-nums text-textPrimary">{row.activity}</span>
        <DeltaValue value={row.delta} className="text-11" />
      </span>
    ),
  },
];

/**
 * Top prediction markets by 24h activity with community conviction bars.
 */
export default function TrendingMarketsCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="trending-markets-title"
      title={TRENDING_MARKETS.title}
      icon={<LuChartColumn className="h-4 w-4 shrink-0 text-accentCyan" aria-hidden="true" />}
      viewAll={{ href: TRENDING_MARKETS.viewAllHref }}
      footer={{ label: TRENDING_MARKETS.footerLabel, href: TRENDING_MARKETS.viewAllHref }}
      className={className}
    >
      <DataTable
        columns={tableColumns}
        rows={TRENDING_MARKETS.rows}
        caption={TRENDING_MARKETS.title}
      />
    </DashboardPanel>
  );
}
