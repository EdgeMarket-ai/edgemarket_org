import { FaBitcoin, FaEthereum } from "react-icons/fa6";
import { LuCoins, LuCpu, LuLayers } from "react-icons/lu";
import DashboardPanel from "@/components/common/DashboardPanel";
import DataTable from "@/components/common/DataTable";
import { TOP_SUBJECTS } from "@/constants/overview";

const { columns } = TOP_SUBJECTS;

const SUBJECT_ICONS = {
  bitcoin: { Icon: FaBitcoin, color: "#f7931a" },
  ethereum: { Icon: FaEthereum, color: "#60a5fa" },
  "ai-web3": { Icon: LuCpu, color: "#38bdf8" },
  defi: { Icon: LuCoins, color: "#818cf8" },
  "layer-2": { Icon: LuLayers, color: "#94a3b8" },
};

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
    render: (row) => {
      const entry = SUBJECT_ICONS[row.id];
      const Icon = entry?.Icon;
      return (
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          {Icon && (
            <span
              aria-hidden="true"
              className="grid h-5 w-5 shrink-0 place-items-center rounded-full"
              style={{ backgroundColor: `${entry.color}24`, color: entry.color }}
            >
              <Icon className="h-3.5 w-3.5" />
            </span>
          )}
          {row.subject}
        </span>
      );
    },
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
      icon={<LuLayers className="h-4 w-4 shrink-0 text-accentCyan" aria-hidden="true" />}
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
