import { resolveChartBgClass } from "@/components/charts/chartUtils";
import DataTable from "@/components/common/DataTable";
import { TOP_SUBJECTS } from "@/constants/overview";
import DashboardPanel from "@/components/common/DashboardPanel";

const { columns } = TOP_SUBJECTS;

const tableColumns = [
  {
    key: "rank",
    header: columns.rank,
    className: "w-6 pr-2 text-textSecondary",
    render: (_, index) => index + 1,
  },
  {
    key: "subject",
    header: columns.subject,
    className: "pr-3 text-textPrimary",
    render: (row) => (
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        <span
          aria-hidden="true"
          className={`h-3 w-3 shrink-0 rounded-full ring-2 ring-bgSurface ${resolveChartBgClass(row.tone)}`}
        />
        {row.subject}
      </span>
    ),
  },
  {
    key: "mentions",
    header: columns.mentions,
    align: "right",
    className: "pr-3 tabular-nums text-textPrimary",
  },
  {
    key: "sentiment",
    header: columns.sentiment,
    align: "right",
    className: "font-semibold tabular-nums text-badgeVerify",
  },
];

/**
 * Most-mentioned subjects across social intelligence with net sentiment.
 */
export default function TopSubjectsCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="top-subjects-title"
      title={TOP_SUBJECTS.title}
      viewAll={{ href: TOP_SUBJECTS.viewAllHref }}
      footer={{ label: TOP_SUBJECTS.footerLabel, href: TOP_SUBJECTS.viewAllHref }}
      className={className}
    >
      <DataTable
        columns={tableColumns}
        rows={TOP_SUBJECTS.rows}
        caption={TOP_SUBJECTS.title}
      />
    </DashboardPanel>
  );
}
