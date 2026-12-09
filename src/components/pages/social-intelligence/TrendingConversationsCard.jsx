import DashboardPanel from "@/components/common/DashboardPanel";
import DataTable from "@/components/common/DataTable";
import DeltaValue from "@/components/common/DeltaValue";
import MarketQuestion from "@/components/common/MarketQuestion";
import { TRENDING_CONVERSATIONS } from "@/constants/socialIntelligence";

const tableColumns = [
  {
    key: "title",
    header: <span className="sr-only">Conversation</span>,
    className: "pr-3",
    render: (row) => (
      <MarketQuestion
        icon={row.icon}
        question={row.title}
        category={row.platform}
        size="sm"
        avatarSize="md"
        avatarVariant="solid"
      />
    ),
  },
  {
    key: "mentions",
    header: <span className="sr-only">Mentions</span>,
    align: "right",
    className: "px-2 whitespace-nowrap tabular-nums text-textPrimary",
  },
  {
    key: "delta",
    header: <span className="sr-only">Change</span>,
    align: "right",
    className: "pl-2 whitespace-nowrap",
    render: (row) => (
      <DeltaValue
        value={row.delta}
        trend={row.trend}
        tone={row.trend === "down" ? "danger" : "verify"}
        className="text-xs"
      />
    ),
  },
];

/**
 * Fastest-growing community conversations with mention counts and 24h change.
 */
export default function TrendingConversationsCard({ rows, emptyLabel, className = "" }) {
  return (
    <DashboardPanel
      id="trending-conversations"
      titleId="trending-conversations-title"
      title={TRENDING_CONVERSATIONS.title}
      viewAll={{ href: TRENDING_CONVERSATIONS.viewAllHref }}
      footer={{ label: TRENDING_CONVERSATIONS.footerLabel, href: TRENDING_CONVERSATIONS.viewAllHref }}
      className={className}
    >
      <DataTable
        columns={tableColumns}
        rows={rows}
        caption={TRENDING_CONVERSATIONS.title}
        emptyLabel={emptyLabel}
        className="-mt-2"
      />
    </DashboardPanel>
  );
}
