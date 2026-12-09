import AvatarStack from "@/components/common/AvatarStack";
import Badge from "@/components/common/Badge";
import DashboardPanel from "@/components/common/DashboardPanel";
import DataTable from "@/components/common/DataTable";
import {
  SENTIMENT_BADGE_VARIANTS,
  SENTIMENT_LABELS,
  TOP_INFLUENCERS,
} from "@/constants/socialIntelligence";

const { columns } = TOP_INFLUENCERS;

const tableColumns = [
  {
    key: "influencer",
    header: columns.influencer,
    className: "pr-3 whitespace-nowrap",
    render: (row) => (
      <span className="flex items-center gap-2.5">
        <AvatarStack initials={[row.initials]} label={row.handle} />
        <span className="flex flex-col leading-tight">
          <span className="text-13 text-textPrimary">{row.handle}</span>
          <span className="text-11 text-textSecondary">{row.platform}</span>
        </span>
      </span>
    ),
  },
  {
    key: "sentiment",
    header: columns.sentiment,
    align: "center",
    className: "px-2",
    render: (row) => (
      <Badge variant={SENTIMENT_BADGE_VARIANTS[row.sentiment]}>{SENTIMENT_LABELS[row.sentiment]}</Badge>
    ),
  },
  {
    key: "reach",
    header: columns.reach,
    align: "right",
    className: "px-2 tabular-nums text-textPrimary",
  },
  {
    key: "engagement",
    header: columns.engagement,
    align: "right",
    className: "pl-2 tabular-nums text-textPrimary",
  },
];

/**
 * Most influential voices by reach, with their prevailing sentiment and engagement.
 */
export default function TopInfluencersCard({ rows, emptyLabel, className = "" }) {
  return (
    <DashboardPanel
      id="top-influencers"
      titleId="top-influencers-title"
      title={TOP_INFLUENCERS.title}
      viewAll={{ href: TOP_INFLUENCERS.viewAllHref }}
      className={className}
    >
      <DataTable
        columns={tableColumns}
        rows={rows}
        caption={TOP_INFLUENCERS.title}
        emptyLabel={emptyLabel}
        minWidthClass="min-w-sm"
      />
    </DashboardPanel>
  );
}
