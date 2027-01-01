import SectionTabsBar from "@/components/common/SectionTabsBar";
import StatTiles from "@/components/common/StatTiles";
import CommunitySignalsCard from "@/components/pages/social-intelligence/CommunitySignalsCard";
import OverallSentimentCard from "@/components/pages/social-intelligence/OverallSentimentCard";
import SentimentOverTimeCard from "@/components/pages/social-intelligence/SentimentOverTimeCard";
import SocialBoard from "@/components/pages/social-intelligence/SocialBoard";
import SocialIntelligenceHeader from "@/components/pages/social-intelligence/SocialIntelligenceHeader";
import {
  SOCIAL_FILTERS_LABEL,
  SOCIAL_STAT_CAPTION,
  SOCIAL_STAT_ILLUSTRATIONS,
  SOCIAL_STATS,
  SOCIAL_TABS,
} from "@/constants/socialIntelligence";

export const metadata = {
  title: "Votes & Social Intelligence | EdgeMarket",
  description:
    "Real-time social signals, community votes and sentiment across Web2 and Web3.",
};

export default function SocialIntelligencePage() {
  return (
    <div className="space-y-4 px-4 pt-3 pb-8 sm:px-6 xl:px-8">
      <SocialIntelligenceHeader />
      <StatTiles
        items={SOCIAL_STATS}
        illustrations={SOCIAL_STAT_ILLUSTRATIONS}
        caption={SOCIAL_STAT_CAPTION}
      />
      <SectionTabsBar
        tabs={SOCIAL_TABS}
        filtersLabel={SOCIAL_FILTERS_LABEL}
        ariaLabel="Social intelligence sections"
      />

      <SocialBoard>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <SentimentOverTimeCard className="xl:col-span-7" />
          <OverallSentimentCard className="xl:col-span-5" />
        </div>
      </SocialBoard>

      <CommunitySignalsCard />
    </div>
  );
}
