import DashboardPanel from "@/components/common/DashboardPanel";
import DataTable from "@/components/common/DataTable";
import DeltaValue from "@/components/common/DeltaValue";
import MarketAvatar from "@/components/common/MarketAvatar";
import { TRENDING_BY_CATEGORY } from "@/constants/trendingMarkets";

const { columns } = TRENDING_BY_CATEGORY;

const tableColumns = [
  {
    key: "category",
    header: columns.category,
    className: "pr-2",
    render: (row) => (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap text-xs text-textPrimary">
        <MarketAvatar icon={row.icon} tone={row.tone} size="xs" />
        {row.label}
      </span>
    ),
  },
  {
    key: "markets",
    header: columns.markets,
    align: "right",
    className: "px-2 text-xs tabular-nums text-textPrimary",
  },
  {
    key: "volume",
    header: columns.volume,
    align: "right",
    className: "px-2 text-xs tabular-nums text-textPrimary",
  },
  {
    key: "change",
    header: columns.change,
    align: "right",
    className: "pl-2 whitespace-nowrap",
    render: (row) => <DeltaValue value={row.change} className="text-xs" />,
  },
];

/**
 * Categories ranked by active markets, 24h volume and 24h change.
 */
export default function TrendingByCategoryCard({ className = "" }) {
  return (
    <DashboardPanel
      id="trending-by-category"
      titleId="trending-by-category-title"
      title={TRENDING_BY_CATEGORY.title}
      viewAll={{ href: TRENDING_BY_CATEGORY.viewAllHref }}
      className={className}
    >
      <DataTable
        columns={tableColumns}
        rows={TRENDING_BY_CATEGORY.rows}
        caption={TRENDING_BY_CATEGORY.title}
        minWidthClass="min-w-sm"
        className="-mt-1"
      />
    </DashboardPanel>
  );
}
