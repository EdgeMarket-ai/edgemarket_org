"use client";

import { useState } from "react";
import { LuArrowRight, LuChevronRight } from "react-icons/lu";
import Button from "@/components/common/Button";
import DashboardPanel from "@/components/common/DashboardPanel";
import DataTable from "@/components/common/DataTable";
import DeltaValue from "@/components/common/DeltaValue";
import UnderlineTabs from "@/components/common/UnderlineTabs";
import { TOP_MOVERS } from "@/constants/predictionIntelligence";
import ConvictionBadge from "./ConvictionBadge";
import MarketQuestion from "@/components/common/MarketQuestion";

const { columns } = TOP_MOVERS;

const tableColumns = [
  {
    key: "market",
    header: <span className="sr-only">{columns.market}</span>,
    className: "min-w-56 pr-4",
    render: (row) => (
      <MarketQuestion
        icon={row.icon}
        question={row.question}
        category={row.category}
        size="sm"
        avatarSize="md"
        avatarVariant="solid"
      />
    ),
  },
  {
    key: "yes",
    header: columns.yes,
    align: "center",
    className: "px-2 text-sm font-semibold tabular-nums text-textPrimary",
    render: (row) => `${row.yes}%`,
  },
  {
    key: "change",
    header: columns.change,
    align: "center",
    className: "px-2",
    render: (row) => (
      <DeltaValue
        value={row.change}
        trend={row.trend}
        tone={row.trend === "down" ? "danger" : "verify"}
        className="text-sm"
      />
    ),
  },
  {
    key: "conviction",
    header: columns.conviction,
    align: "center",
    className: "px-2",
    render: (row) => <ConvictionBadge level={row.conviction} score={row.convictionScore} />,
  },
  {
    key: "volume",
    header: columns.volume,
    align: "right",
    className: "px-2 text-sm font-semibold tabular-nums text-textPrimary",
  },
  {
    key: "open",
    header: <span className="sr-only">Open</span>,
    align: "right",
    className: "w-8 pl-2",
    render: () => <LuChevronRight className="ml-auto h-4 w-4 text-textSecondary" aria-hidden="true" />,
  },
];

/**
 * Biggest 24h movers with Rising / Falling / Most Active views.
 */
export default function TopMoversCard({ className = "" }) {
  const [tab, setTab] = useState(TOP_MOVERS.tabs[0].id);

  return (
    <DashboardPanel
      id="top-movers"
      titleId="top-movers-title"
      title={TOP_MOVERS.title}
      info={TOP_MOVERS.infoLabel}
      className={className}
    >
      <UnderlineTabs
        items={TOP_MOVERS.tabs}
        value={tab}
        onChange={setTab}
        size="sm"
        ariaLabel="Top movers view"
        className="border-b border-borderPrimary"
      />

      <DataTable
        columns={tableColumns}
        rows={TOP_MOVERS.rows[tab]}
        caption={`${TOP_MOVERS.title}: ${TOP_MOVERS.tabs.find((t) => t.id === tab).label}`}
        minWidthClass="min-w-xl"
        className="mt-3"
      />

      <div className="mt-4 flex justify-center">
        <Button variant="secondary" size="sm" href={TOP_MOVERS.viewAllHref} className="text-accentBlue">
          <span>{TOP_MOVERS.viewAllLabel}</span>
          <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </DashboardPanel>
  );
}
