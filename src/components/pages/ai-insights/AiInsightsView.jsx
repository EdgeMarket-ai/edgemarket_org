"use client";

import { useState } from "react";
import {
  AI_HEADER,
  AI_REPORTS_HEADER,
  AI_REPORTS_STATS,
  AI_STATS,
  AI_TABS,
  FORECASTS_HEADER,
  FORECASTS_STATS,
  ONCHAIN_INSIGHTS_HEADER,
  ONCHAIN_INSIGHTS_STATS,
  SECTOR_INSIGHTS_HEADER,
  SECTOR_INSIGHTS_STATS,
  SOCIAL_INSIGHTS_HEADER,
  SOCIAL_INSIGHTS_STATS,
} from "@/constants/aiInsights";
import AiForecasts from "./AiForecasts";
import AiInsightsHeader from "./AiInsightsHeader";
import AiReportsSection from "./AiReportsSection";
import AiStats from "./AiStats";
import AiSummary from "./AiSummary";
import ConfidenceMeter from "./ConfidenceMeter";
import ForecastsSection from "./ForecastsSection";
import { Icon } from "./icons";
import IntelligenceFeed from "./IntelligenceFeed";
import KeyInsights from "./KeyInsights";
import MarketInsight from "./MarketInsight";
import OnChainInsightsSection from "./OnChainInsightsSection";
import SectorInsightsSection from "./SectorInsightsSection";
import SocialInsightsSection from "./SocialInsightsSection";

const TAB_CONFIG = {
  "Social Insights": {
    header: SOCIAL_INSIGHTS_HEADER,
    stats: SOCIAL_INSIGHTS_STATS,
    showSummary: false,
  },
  "On-Chain Insights": {
    header: ONCHAIN_INSIGHTS_HEADER,
    stats: ONCHAIN_INSIGHTS_STATS,
    showSummary: false,
  },
  "Sector Insights": {
    header: SECTOR_INSIGHTS_HEADER,
    stats: SECTOR_INSIGHTS_STATS,
    showSummary: false,
  },
  Forecasts: {
    header: FORECASTS_HEADER,
    stats: FORECASTS_STATS,
    showSummary: false,
  },
  "AI Reports": {
    header: AI_REPORTS_HEADER,
    stats: AI_REPORTS_STATS,
    showSummary: false,
  },
};

/**
 * Coordinates the AI Insights header, KPI stats, summary banner, 6-tab bar, and active tab view.
 */
export default function AiInsightsView() {
  const [active, setActive] = useState(AI_TABS[0].label);
  const config = TAB_CONFIG[active];

  return (
    <div className="space-y-3">
      <AiInsightsHeader
        subPageLabel={config?.header.subPageLabel}
        title={config?.header.title ?? AI_HEADER.title}
        subtitle={config?.header.subtitle ?? AI_HEADER.subtitle}
        imageSrc={config?.header.image ?? AI_HEADER.image}
      />

      <AiStats items={config?.stats ?? AI_STATS} />

      {(config?.showSummary ?? true) && <AiSummary />}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {AI_TABS.map((tab) => (
          <button
            key={tab.label}
            type="button"
            aria-pressed={active === tab.label}
            onClick={() => setActive(tab.label)}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-2 py-2.5 text-xs font-semibold transition-colors ${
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

      {active === "Social Insights" ? (
        <SocialInsightsSection />
      ) : active === "On-Chain Insights" ? (
        <OnChainInsightsSection />
      ) : active === "Sector Insights" ? (
        <SectorInsightsSection />
      ) : active === "Forecasts" ? (
        <ForecastsSection />
      ) : active === "AI Reports" ? (
        <AiReportsSection />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <MarketInsight className="lg:col-span-8" />
            <AiForecasts className="lg:col-span-4" />
            <KeyInsights className="lg:col-span-7 xl:col-span-8" />
            <ConfidenceMeter className="lg:col-span-5 xl:col-span-4" />
          </div>
          <IntelligenceFeed />
        </>
      )}
    </div>
  );
}
