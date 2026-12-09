"use client";

import { useState } from "react";
import { LuListFilter } from "react-icons/lu";
import Button from "@/components/common/Button";
import UnderlineTabs from "@/components/common/UnderlineTabs";
import { PREDICTION_FILTERS_LABEL, PREDICTION_TABS } from "@/constants/predictionIntelligence";

/**
 * Section tabs (jump links to each panel) with the page-level Filters action.
 */
export default function PredictionTabsBar() {
  const [activeTab, setActiveTab] = useState(PREDICTION_TABS[0].id);

  return (
    <div className="flex items-end justify-between gap-4 border-b border-borderPrimary">
      <UnderlineTabs
        items={PREDICTION_TABS}
        value={activeTab}
        onChange={setActiveTab}
        ariaLabel="Prediction intelligence sections"
        className="min-w-0"
      />
      <Button variant="secondary" size="md" className="mb-2 shrink-0">
        <LuListFilter className="h-4 w-4" aria-hidden="true" />
        <span>{PREDICTION_FILTERS_LABEL}</span>
      </Button>
    </div>
  );
}
