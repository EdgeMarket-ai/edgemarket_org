import { LuShieldCheck } from "react-icons/lu";
import Badge from "@/components/common/Badge";
import DataTable from "@/components/common/DataTable";
import { OUTCOME_RESULT_VARIANTS, RECENT_OUTCOMES } from "@/constants/overview";
import DashboardPanel from "@/components/common/DashboardPanel";

const { columns } = RECENT_OUTCOMES;

const tableColumns = [
  {
    key: "outcome",
    header: columns.outcome,
    className: "pr-3 leading-snug text-textPrimary",
  },
  {
    key: "result",
    header: columns.result,
    align: "center",
    className: "px-2",
    render: (row) => (
      <Badge variant={OUTCOME_RESULT_VARIANTS[row.result]} className="uppercase">
        {row.result}
      </Badge>
    ),
  },
  {
    key: "validated",
    header: columns.validated,
    align: "right",
    className: "whitespace-nowrap pl-2 text-textSecondary",
    render: (row) => row.validated || "—",
  },
];

/**
 * Latest outcomes settled through community truth validation.
 */
export default function RecentOutcomesCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="recent-outcomes-title"
      title={RECENT_OUTCOMES.title}
      icon={<LuShieldCheck className="h-4 w-4 shrink-0 text-badgeVerify" aria-hidden="true" />}
      viewAll={{ href: RECENT_OUTCOMES.viewAllHref }}
      footer={{ label: RECENT_OUTCOMES.footerLabel, href: RECENT_OUTCOMES.viewAllHref }}
      className={className}
    >
      <DataTable
        columns={tableColumns}
        rows={RECENT_OUTCOMES.rows}
        caption={RECENT_OUTCOMES.title}
      />
    </DashboardPanel>
  );
}
