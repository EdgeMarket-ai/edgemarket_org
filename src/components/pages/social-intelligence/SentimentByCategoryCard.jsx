import StackedBar from "@/components/charts/StackedBar";
import Badge from "@/components/common/Badge";
import DashboardPanel from "@/components/common/DashboardPanel";
import DataTable from "@/components/common/DataTable";
import MarketAvatar from "@/components/common/MarketAvatar";
import {
  SENTIMENT_BADGE_VARIANTS,
  SENTIMENT_BY_CATEGORY,
  SENTIMENT_LABELS,
} from "@/constants/socialIntelligence";

const { columns } = SENTIMENT_BY_CATEGORY;

const tableColumns = [
  {
    key: "category",
    header: columns.category,
    className: "pr-3 whitespace-nowrap",
    render: (row) => (
      <span className="flex items-center gap-2.5 text-textPrimary">
        <MarketAvatar icon={row.icon} size="sm" />
        {row.label}
      </span>
    ),
  },
  {
    key: "breakdown",
    header: columns.breakdown,
    className: "w-1/2 min-w-40 px-2",
    render: (row) => (
      <div>
        <StackedBar
          segments={[
            { id: "bullish", value: row.bullish, tone: "verify" },
            { id: "neutral", value: row.neutral, tone: "muted" },
            { id: "bearish", value: row.bearish, tone: "danger" },
          ]}
          size="sm"
          label={`Bullish ${row.bullish}%, neutral ${row.neutral}%, bearish ${row.bearish}%`}
        />
        <div className="mt-1.5 flex justify-between text-11 tabular-nums" aria-hidden="true">
          <span className="text-badgeVerify">{row.bullish}%</span>
          <span className="text-textSecondary">{row.neutral}%</span>
          <span className="text-danger">{row.bearish}%</span>
        </div>
      </div>
    ),
  },
  {
    key: "sentiment",
    header: columns.sentiment,
    align: "right",
    className: "pl-2",
    render: (row) => (
      <Badge variant={SENTIMENT_BADGE_VARIANTS[row.sentiment]}>{SENTIMENT_LABELS[row.sentiment]}</Badge>
    ),
  },
];

/**
 * Bullish / neutral / bearish split per topic category with an overall sentiment label.
 */
export default function SentimentByCategoryCard({ rows, emptyLabel, className = "" }) {
  return (
    <DashboardPanel
      id="sentiment-by-category"
      titleId="sentiment-by-category-title"
      title={SENTIMENT_BY_CATEGORY.title}
      viewAll={{ href: SENTIMENT_BY_CATEGORY.viewAllHref }}
      className={className}
    >
      <DataTable
        columns={tableColumns}
        rows={rows}
        caption={SENTIMENT_BY_CATEGORY.title}
        emptyLabel={emptyLabel}
        minWidthClass="min-w-sm"
      />
    </DashboardPanel>
  );
}
