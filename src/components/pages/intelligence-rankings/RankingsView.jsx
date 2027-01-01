"use client";

import { useState } from "react";
import { RANKING_TABS } from "@/constants/intelligenceRankings";
import AccuracyTrendCard from "./AccuracyTrendCard";
import CommunityContributorsLower from "./CommunityContributorsLower";
import RankingInfoCards from "./RankingInfoCards";
import RankingsBoard from "./RankingsBoard";
import RankingsCta from "./RankingsCta";
import TopByCategoryCard from "./TopByCategoryCard";

/**
 * Coordinates the active leaderboard tab with the lower analytics, insights, and CTA sections.
 * Shows Community Contributors analytics when the "community" tab is active, and standard
 * Forecaster/Validator analytics for the other two tabs.
 */
export default function RankingsView() {
  const [activeTab, setActiveTab] = useState(RANKING_TABS[0].id);

  return (
    <div className="space-y-4">
      <RankingsBoard activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "community" ? (
        <CommunityContributorsLower />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <AccuracyTrendCard className="lg:col-span-7" />
            <TopByCategoryCard className="lg:col-span-5" />
          </div>

          <RankingInfoCards />
          <RankingsCta />
        </>
      )}
    </div>
  );
}
