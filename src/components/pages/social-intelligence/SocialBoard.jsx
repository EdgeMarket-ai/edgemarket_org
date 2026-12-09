"use client";

import { useMemo, useState } from "react";
import FilterToolbar from "@/components/common/FilterToolbar";
import {
  OPPOSED_TOPICS,
  SENTIMENT_BY_CATEGORY,
  SOCIAL_FILTERS,
  SUPPORTED_TOPICS,
  TOP_INFLUENCERS,
  TRENDING_CONVERSATIONS,
} from "@/constants/socialIntelligence";
import SentimentByCategoryCard from "./SentimentByCategoryCard";
import TopicTableCard from "./TopicTableCard";
import TopInfluencersCard from "./TopInfluencersCard";
import TrendingConversationsCard from "./TrendingConversationsCard";

const EMPTY_LABEL = "No matches for these filters.";

/** Sort key per list for each "Sort by" option. */
const SORT_KEYS = {
  engagement: { topics: "mentionsValue", conversations: "mentionsValue", influencers: "engagementValue" },
  mentions: { topics: "mentionsValue", conversations: "mentionsValue", influencers: "reachValue" },
};

const byDesc = (key) => (a, b) => b[key] - a[key];

/**
 * Filter toolbar plus the lists it drives (topics, conversations, categories, influencers).
 * `children` (the sentiment charts) render between the toolbar and the lists, unfiltered.
 */
export default function SocialBoard({ children }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [windowHours, setWindowHours] = useState(SOCIAL_FILTERS.defaultWindow);
  const [sort, setSort] = useState("engagement");

  const lists = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = (text) => !query || text.toLowerCase().includes(query);
    const inCategory = (value) => category === "all" || value === category;
    const onPlatform = (value) => platform === "all" || value === platform;
    const keys = SORT_KEYS[sort];

    const topics = (rows) =>
      rows
        .filter((row) => matches(row.topic) && inCategory(row.category))
        .sort(byDesc(keys.topics));

    return {
      supported: topics(SUPPORTED_TOPICS.rows),
      opposed: topics(OPPOSED_TOPICS.rows),
      conversations: TRENDING_CONVERSATIONS.rows
        .filter(
          (row) =>
            matches(row.title) &&
            inCategory(row.category) &&
            onPlatform(row.platform) &&
            row.hoursAgo <= Number(windowHours),
        )
        .sort(byDesc(keys.conversations)),
      categories: SENTIMENT_BY_CATEGORY.rows.filter(
        (row) => matches(row.label) && inCategory(row.category),
      ),
      influencers: TOP_INFLUENCERS.rows
        .filter((row) => matches(row.handle) && inCategory(row.category) && onPlatform(row.platform))
        .sort(byDesc(keys.influencers)),
    };
  }, [search, category, platform, windowHours, sort]);

  return (
    <>
      <FilterToolbar
        search={{ value: search, onChange: setSearch, placeholder: SOCIAL_FILTERS.searchPlaceholder }}
        filters={[
          { id: "category", options: SOCIAL_FILTERS.categories, value: category, onChange: setCategory, ariaLabel: "Category", className: "xl:w-40" },
          { id: "platform", options: SOCIAL_FILTERS.platforms, value: platform, onChange: setPlatform, ariaLabel: "Platform", className: "xl:w-40" },
          { id: "window", options: SOCIAL_FILTERS.windows, value: windowHours, onChange: setWindowHours, ariaLabel: "Time window", className: "xl:w-28" },
          { id: "sort", options: SOCIAL_FILTERS.sorts, value: sort, onChange: setSort, ariaLabel: "Sort lists", className: "xl:w-48" },
        ]}
        inlineFrom="xl"
      />

      {children}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <TopicTableCard
          id="supported-topics"
          config={SUPPORTED_TOPICS}
          rows={lists.supported}
          emptyLabel={EMPTY_LABEL}
        />
        <TopicTableCard
          id="opposed-topics"
          config={OPPOSED_TOPICS}
          rows={lists.opposed}
          emptyLabel={EMPTY_LABEL}
        />
        <TrendingConversationsCard
          rows={lists.conversations}
          emptyLabel={EMPTY_LABEL}
          className="md:col-span-2 xl:col-span-1"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <SentimentByCategoryCard rows={lists.categories} emptyLabel={EMPTY_LABEL} />
        <TopInfluencersCard rows={lists.influencers} emptyLabel={EMPTY_LABEL} />
      </div>
    </>
  );
}
