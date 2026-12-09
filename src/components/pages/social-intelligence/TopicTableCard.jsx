import ProgressBar from "@/components/charts/ProgressBar";
import DashboardPanel from "@/components/common/DashboardPanel";
import DataTable from "@/components/common/DataTable";
import { TONES } from "@/constants/tones";

/**
 * Ranked topic table with a share bar (positive % for supported, negative % for opposed topics).
 *
 * config: { title, columns, tone, viewAllHref, footerLabel } — see SUPPORTED_TOPICS / OPPOSED_TOPICS.
 */
export default function TopicTableCard({ id, config, rows, emptyLabel, className = "" }) {
  const { columns, tone } = config;
  const toneText = TONES[tone]?.text || "text-textPrimary";

  const tableColumns = [
    {
      key: "rank",
      header: columns.rank,
      className: "w-6 pr-2 text-textSecondary",
      render: (_, index) => index + 1,
    },
    {
      key: "topic",
      header: columns.topic,
      className: "pr-3 leading-snug text-textPrimary",
    },
    {
      key: "share",
      header: <span className={toneText}>{columns.share}</span>,
      className: "w-20 pr-3",
      render: (row) => (
        <div className="flex flex-col gap-1.5">
          <span className={`text-11 font-semibold tabular-nums ${toneText}`}>{row.share}%</span>
          <ProgressBar value={row.share} tone={tone} size="xs" label={`${row.share}% ${columns.share}`} />
        </div>
      ),
    },
    {
      key: "mentions",
      header: columns.mentions,
      align: "right",
      className: "whitespace-nowrap tabular-nums text-textPrimary",
    },
  ];

  return (
    <DashboardPanel
      id={id}
      titleId={`${id}-title`}
      title={config.title}
      viewAll={{ href: config.viewAllHref }}
      footer={{ label: config.footerLabel, href: config.viewAllHref }}
      className={className}
    >
      <DataTable columns={tableColumns} rows={rows} caption={config.title} emptyLabel={emptyLabel} />
    </DashboardPanel>
  );
}
