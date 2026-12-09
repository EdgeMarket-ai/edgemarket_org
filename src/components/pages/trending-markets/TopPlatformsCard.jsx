import DashboardPanel from "@/components/common/DashboardPanel";
import DataTable from "@/components/common/DataTable";
import MarketAvatar from "@/components/common/MarketAvatar";
import { TOP_PLATFORMS } from "@/constants/trendingMarkets";

const { columns } = TOP_PLATFORMS;

const tableColumns = [
  {
    key: "platform",
    header: columns.platform,
    className: "pr-2",
    render: (row) => (
      <span
        className={`inline-flex items-center gap-2.5 whitespace-nowrap text-xs ${
          row.highlight ? "font-medium text-accentOrange" : "text-textPrimary"
        }`}
      >
        <MarketAvatar icon={row.icon} size="sm" variant="solid" />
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
    key: "share",
    header: columns.share,
    align: "right",
    className: "pl-2 text-xs tabular-nums text-textPrimary",
  },
];

/**
 * Prediction platforms ranked by markets, 24h volume and share of total volume.
 */
export default function TopPlatformsCard({ className = "" }) {
  return (
    <DashboardPanel
      id="top-platforms"
      titleId="top-platforms-title"
      title={TOP_PLATFORMS.title}
      viewAll={{ href: TOP_PLATFORMS.viewAllHref }}
      className={className}
    >
      <DataTable
        columns={tableColumns}
        rows={TOP_PLATFORMS.rows}
        caption={TOP_PLATFORMS.title}
        className="-mt-1"
      />
    </DashboardPanel>
  );
}
