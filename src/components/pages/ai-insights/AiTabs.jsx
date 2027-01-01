"use client";

import { useState } from "react";
import { AI_TABS } from "@/constants/aiInsights";
import { Icon } from "./icons";

export default function AiTabs() {
  // Only highlights the active tab; swap the content below based on `active` when each view exists.
  const [active, setActive] = useState(AI_TABS[0].label);

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {AI_TABS.map((tab) => (
        <button
          key={tab.label}
          type="button"
          aria-pressed={active === tab.label}
          onClick={() => setActive(tab.label)}
          className={`flex items-center justify-center gap-2 rounded-lg border px-2 py-2.5 text-xs font-semibold transition-colors ${
            active === tab.label
              ? "border-actionPrimary bg-actionPrimary text-textOnAction shadow-[0_0_14px_rgba(37,99,235,0.45)]"
              : "border-borderPrimary bg-bgSecondary text-textSecondary hover:border-borderAccent hover:text-textPrimary"
          }`}
        >
          <Icon name={tab.icon} className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
