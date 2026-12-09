"use client";

import { useState } from "react";
import { LuListFilter } from "react-icons/lu";
import Button from "@/components/common/Button";
import UnderlineTabs from "@/components/common/UnderlineTabs";

/**
 * Page section tabs (jump links to each panel) with an optional Filters action on the right.
 *
 * tabs: [{ id, label, href }]
 */
export default function SectionTabsBar({ tabs = [], filtersLabel, ariaLabel }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  return (
    <div className="flex items-end justify-between gap-4 border-b border-borderPrimary">
      <UnderlineTabs
        items={tabs}
        value={activeTab}
        onChange={setActiveTab}
        ariaLabel={ariaLabel}
        className="min-w-0"
      />
      {filtersLabel && (
        <Button variant="secondary" size="md" className="mb-2 shrink-0">
          <LuListFilter className="h-4 w-4" aria-hidden="true" />
          <span>{filtersLabel}</span>
        </Button>
      )}
    </div>
  );
}
