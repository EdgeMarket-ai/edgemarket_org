import { ROUTES } from "./routes";
import {
  LuMessageSquareText,
  LuMessagesSquare,
  LuMinus,
  LuSparkles,
  LuThumbsDown,
  LuThumbsUp,
  LuUserRound,
  LuUsersRound,
} from "react-icons/lu";

export const SOCIAL_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Social Intelligence" },
  ],
  title: "Social Intelligence",
  tagline: "What people want, support and oppose",
  description:
    "Real-time signals from across Web3. Discover what the community cares about, what they support, what they oppose and how sentiment is evolving.",
  // Add the hero artwork here once it is in /public/images, e.g.
  // image: { src: "/images/social-community.png", width: 1500, height: 1000 },
  image: null,
};

export const SOCIAL_STAT_ICON_MAP = {
  "total-mentions": LuMessageSquareText,
  "positive-mentions": LuThumbsUp,
  "neutral-mentions": LuMinus,
  "negative-mentions": LuThumbsDown,
  engagement: LuUsersRound,
  "unique-authors": LuUserRound,
};

export const SOCIAL_STATS = [
  {
    id: "total-mentions",
    label: "Total Mentions (24h)",
    value: "256.8K",
    delta: "14.7%",
    trend: "up",
    tone: "blue",
    sparkline: [48, 51, 53, 39, 51, 50, 55, 49, 53, 60, 58, 65, 59, 62, 77, 74, 78, 85],
  },
  {
    id: "positive-mentions",
    label: "Positive Mentions",
    value: "62.4%",
    delta: "5.8%",
    trend: "up",
    tone: "verify",
    sparkline: [37, 34, 49, 48, 51, 52, 61, 52, 61, 56, 62, 66, 61, 59, 68, 75, 75, 74],
  },
  {
    id: "neutral-mentions",
    label: "Neutral Mentions",
    value: "25.1%",
    delta: "1.3%",
    trend: "up",
    tone: "cyan",
    sparklineTone: "muted",
    sparkline: [52, 45, 46, 49, 57, 47, 47, 47, 46, 51, 56, 60, 53, 54, 53, 54, 62, 59],
  },
  {
    id: "negative-mentions",
    label: "Negative Mentions",
    value: "12.5%",
    delta: "2.1%",
    trend: "down",
    tone: "danger",
    deltaTone: "danger",
    sparkline: [39, 36, 54, 53, 56, 43, 51, 61, 54, 64, 46, 66, 45, 54, 46, 66, 64, 71],
  },
  {
    id: "engagement",
    label: "Engagement (24h)",
    value: "1.92M",
    delta: "18.3%",
    trend: "up",
    tone: "purple",
    sparkline: [41, 47, 41, 53, 51, 45, 60, 51, 50, 50, 61, 58, 75, 78, 66, 67, 78, 73],
  },
  {
    id: "unique-authors",
    label: "Unique Authors (24h)",
    value: "98.7K",
    delta: "12.2%",
    trend: "up",
    tone: "blue",
    sparkline: [41, 48, 40, 45, 56, 50, 51, 63, 64, 67, 66, 63, 70, 75, 74, 69, 72, 76],
  },
];

export const SOCIAL_STAT_CAPTION = "vs yesterday";

/** In-page section tabs; each one scrolls to its section. */
export const SOCIAL_TABS = [
  { id: "overview", label: "Overview", href: "#sentiment-over-time" },
  { id: "topics", label: "Topics", href: "#sentiment-by-category" },
  { id: "support", label: "Support", href: "#supported-topics" },
  { id: "opposition", label: "Opposition", href: "#opposed-topics" },
  { id: "influencers", label: "Influencers", href: "#top-influencers" },
  { id: "signals", label: "Signals", href: "#community-signals" },
];

export const SOCIAL_FILTERS_LABEL = "Filters";

/** Toolbar filters. They narrow the topic, conversation, category and influencer lists below. */
export const SOCIAL_FILTERS = {
  searchPlaceholder: "Search topics, markets or keywords...",
  categories: [
    { value: "all", label: "All Categories" },
    { value: "Crypto", label: "Crypto" },
    { value: "DeFi", label: "DeFi" },
    { value: "AI", label: "AI" },
    { value: "Infrastructure", label: "Infrastructure" },
    { value: "NFT & Gaming", label: "NFT & Gaming" },
    { value: "Memecoins", label: "Memecoins" },
    { value: "Macro", label: "Macro" },
  ],
  platforms: [
    { value: "all", label: "All Platforms" },
    { value: "X", label: "X" },
    { value: "Reddit", label: "Reddit" },
    { value: "Telegram", label: "Telegram" },
    { value: "Discord", label: "Discord" },
    { value: "Farcaster", label: "Farcaster" },
  ],
  /** Conversation recency window, in hours. */
  windows: [
    { value: "24", label: "24h" },
    { value: "168", label: "7 days" },
    { value: "720", label: "30 days" },
  ],
  sorts: [
    { value: "engagement", label: "Sort by: Engagement" },
    { value: "mentions", label: "Sort by: Mentions" },
  ],
  defaultWindow: "24",
};

export const SENTIMENT_OVER_TIME = {
  title: "Sentiment Over Time",
  infoLabel: "Share of positive, neutral and negative mentions",
  defaultRange: "7D",
  ranges: [
    { id: "7D", label: "7D" },
    { id: "30D", label: "30D" },
    { id: "90D", label: "90D" },
    { id: "1Y", label: "1Y" },
  ],
  /** Stacking order is bottom-up. */
  seriesMeta: [
    { id: "negative", label: "Negative", tone: "danger" },
    { id: "neutral", label: "Neutral", tone: "muted" },
    { id: "positive", label: "Positive", tone: "verify" },
  ],
  legend: [
    { id: "positive", label: "Positive", tone: "verify" },
    { id: "neutral", label: "Neutral", tone: "muted" },
    { id: "negative", label: "Negative", tone: "danger" },
  ],
  data: {
    "7D": {
      xLabels: ["May 13", "06:00", "12:00", "18:00", "May 14", "06:00"],
      series: {
        positive: [61.1, 58.6, 60.6, 61.1, 63.1, 66.5, 68.3, 70.7, 69.9, 69.4, 64.5, 63.1, 62.7, 64.1, 65.7, 63.5, 63.7, 64.1, 62.7, 63.5, 62.7, 63.5, 67.8, 70.3, 67.8, 69.6, 64.8, 63.1, 62.8, 62.6, 59.3, 64.2, 67.1, 67.7, 68.9, 69.0, 65.2, 66.4, 66.1, 63.5],
        neutral: [28.8, 30.6, 29.5, 28.4, 25.7, 23.6, 24.6, 23.8, 22.8, 20.7, 25.3, 26.9, 27.3, 27.4, 26.5, 28.9, 29.0, 28.2, 29.0, 27.5, 24.4, 24.3, 22.0, 22.4, 26.2, 24.5, 28.0, 27.9, 27.5, 27.6, 30.6, 26.1, 25.0, 25.3, 23.1, 22.1, 23.7, 24.7, 23.3, 26.8],
        negative: [10.1, 10.8, 9.9, 10.5, 11.2, 9.9, 7.1, 5.5, 7.3, 9.9, 10.2, 10.0, 10.0, 8.5, 7.8, 7.6, 7.3, 7.7, 8.3, 9.0, 12.9, 12.2, 10.2, 7.3, 6.0, 5.9, 7.2, 9.0, 9.7, 9.8, 10.1, 9.7, 7.9, 7.0, 8.0, 8.9, 11.1, 8.9, 10.6, 9.7],
      },
    },
    "30D": {
      xLabels: ["Apr 15", "Apr 20", "Apr 25", "Apr 30", "May 5", "May 10", "May 14"],
      series: {
        positive: [62.9, 59.9, 62.7, 58.3, 62.1, 66.1, 70.1, 70.3, 68.6, 66.2, 63.7, 64.0, 66.0, 62.7, 64.6, 63.5, 63.5, 64.2, 60.8, 62.5, 59.8, 67.6, 64.4, 71.1, 67.1, 69.7, 68.7, 64.3, 59.0, 61.2, 59.9, 64.1, 63.4, 65.6, 68.9, 66.5, 65.1, 68.5, 63.8, 66.5],
        neutral: [29.7, 29.9, 26.7, 28.9, 29.4, 24.1, 25.0, 24.6, 24.1, 24.5, 24.4, 24.2, 24.3, 26.1, 27.6, 29.2, 28.5, 28.9, 29.1, 27.6, 26.8, 22.8, 24.7, 22.7, 25.2, 23.6, 24.2, 27.3, 29.0, 27.7, 29.7, 26.4, 27.3, 25.8, 24.0, 25.5, 23.8, 21.0, 23.4, 22.9],
        negative: [7.4, 10.2, 10.6, 12.8, 8.5, 9.8, 4.9, 5.1, 7.3, 9.3, 11.9, 11.8, 9.7, 11.2, 7.8, 7.3, 8.0, 6.9, 10.1, 9.9, 13.4, 9.6, 10.9, 6.2, 7.7, 6.7, 7.1, 8.4, 12.0, 11.1, 10.4, 9.5, 9.3, 8.6, 7.1, 8.0, 11.1, 10.5, 12.8, 10.6],
      },
    },
    "90D": {
      xLabels: ["Feb 14", "Feb 28", "Mar 14", "Mar 28", "Apr 11", "Apr 25", "May 14"],
      series: {
        positive: [64.9, 57.3, 58.0, 63.3, 65.0, 65.8, 70.5, 71.9, 70.3, 67.9, 64.0, 64.9, 60.8, 64.6, 63.1, 64.0, 65.2, 63.0, 64.1, 60.7, 65.5, 61.4, 67.1, 72.5, 67.0, 65.9, 67.2, 60.5, 58.2, 59.5, 61.3, 62.6, 68.4, 68.8, 69.7, 66.5, 67.2, 64.2, 64.6, 64.0],
        neutral: [28.0, 30.2, 29.7, 26.5, 24.8, 25.7, 22.5, 23.3, 23.7, 23.8, 24.4, 23.5, 28.7, 26.5, 28.8, 28.0, 26.4, 28.4, 25.2, 27.9, 22.4, 25.8, 24.7, 21.1, 25.0, 25.7, 25.3, 30.1, 30.5, 30.2, 26.7, 26.4, 24.7, 23.8, 21.8, 24.7, 23.4, 23.9, 25.4, 25.5],
        negative: [7.1, 12.5, 12.3, 10.2, 10.2, 8.5, 7.0, 4.8, 6.0, 8.3, 11.6, 11.6, 10.5, 8.9, 8.1, 8.0, 8.4, 8.6, 10.7, 11.4, 12.1, 12.8, 8.2, 6.4, 8.0, 8.4, 7.5, 9.4, 11.3, 10.3, 12.0, 11.0, 6.9, 7.4, 8.5, 8.8, 9.4, 11.9, 10.0, 10.5],
      },
    },
    "1Y": {
      xLabels: ["Jun", "Aug", "Oct", "Dec", "Feb", "Apr", "May"],
      series: {
        positive: [60.5, 59.0, 62.2, 59.5, 63.3, 63.5, 72.0, 67.3, 69.4, 66.2, 65.2, 61.0, 59.7, 63.0, 61.0, 60.3, 66.0, 66.5, 61.5, 64.7, 65.8, 64.1, 68.3, 72.1, 66.4, 66.1, 67.2, 61.4, 63.2, 59.0, 59.4, 61.9, 67.1, 66.3, 68.6, 68.4, 67.2, 66.7, 61.8, 65.1],
        neutral: [30.5, 30.7, 28.0, 28.7, 25.5, 27.2, 22.6, 25.8, 22.7, 24.7, 24.1, 27.2, 28.0, 28.1, 29.6, 31.1, 28.9, 26.6, 29.4, 23.6, 23.7, 23.2, 23.3, 20.9, 26.4, 26.2, 26.7, 28.9, 26.3, 27.8, 28.6, 27.3, 26.5, 27.0, 25.2, 24.6, 24.9, 20.8, 25.3, 23.1],
        negative: [9.0, 10.3, 9.8, 11.8, 11.2, 9.3, 5.4, 6.9, 7.9, 9.1, 10.7, 11.8, 12.3, 8.9, 9.4, 8.6, 5.1, 6.9, 9.1, 11.7, 10.5, 12.7, 8.4, 7.0, 7.2, 7.7, 6.1, 9.7, 10.5, 13.2, 12.0, 10.8, 6.4, 6.7, 6.2, 7.0, 7.9, 12.5, 12.9, 11.8],
      },
    },
  },
};

export const OVERALL_SENTIMENT = {
  title: "Overall Sentiment",
  infoLabel: "Net community sentiment across all tracked mentions",
  headline: { value: "68%", label: "Bullish", delta: "5.8%", trend: "up", caption: "vs yesterday" },
  breakdown: [
    { id: "bullish", label: "Bullish", value: 68, tone: "verify" },
    { id: "neutral", label: "Neutral", value: 25, tone: "muted" },
    { id: "bearish", label: "Bearish", value: 7, tone: "danger" },
  ],
  distributionTitle: "Sentiment Distribution",
  distributionInfo: "Bullish, neutral and bearish share of mentions",
};

/** Sentiment label → Badge variant. */
export const SENTIMENT_BADGE_VARIANTS = {
  bullish: "verify",
  neutral: "neutral",
  bearish: "danger",
};

export const SENTIMENT_LABELS = {
  bullish: "Bullish",
  neutral: "Neutral",
  bearish: "Bearish",
};

export const SUPPORTED_TOPICS = {
  title: "Top Supported Topics",
  columns: { rank: "#", topic: "Topic", share: "Positive %", mentions: "Mentions (24h)" },
  tone: "verify",
  viewAllHref: ROUTES.SOCIAL_INTELLIGENCE,
  footerLabel: "Explore supported topics",
  rows: [
    { id: "btc-etf", topic: "Bitcoin ETF Approval", category: "Crypto", share: 78, mentions: "24.3K", mentionsValue: 24300 },
    { id: "eth-staking", topic: "Ethereum Staking", category: "Crypto", share: 72, mentions: "18.7K", mentionsValue: 18700 },
    { id: "ai-web3", topic: "AI & Web3", category: "AI", share: 69, mentions: "12.1K", mentionsValue: 12100 },
    { id: "defi-summer", topic: "DeFi Summer", category: "DeFi", share: 66, mentions: "9.8K", mentionsValue: 9800 },
    { id: "rwa", topic: "Real World Assets", category: "DeFi", share: 65, mentions: "7.6K", mentionsValue: 7600 },
  ],
};

export const OPPOSED_TOPICS = {
  title: "Top Opposed Topics",
  columns: { rank: "#", topic: "Topic", share: "Negative %", mentions: "Mentions (24h)" },
  tone: "danger",
  viewAllHref: ROUTES.SOCIAL_INTELLIGENCE,
  footerLabel: "Explore opposed topics",
  rows: [
    { id: "meme-scams", topic: "Meme Coin Scams", category: "Memecoins", share: 78, mentions: "16.4K", mentionsValue: 16400 },
    { id: "rug-pulls", topic: "Rug Pull Projects", category: "DeFi", share: 73, mentions: "12.2K", mentionsValue: 12200 },
    { id: "cex", topic: "Centralized Exchanges", category: "Crypto", share: 61, mentions: "9.1K", mentionsValue: 9100 },
    { id: "nft-pricing", topic: "NFT Overpricing", category: "NFT & Gaming", share: 56, mentions: "6.7K", mentionsValue: 6700 },
    { id: "airdrop-bots", topic: "Airdrop Farming Bots", category: "Crypto", share: 54, mentions: "5.3K", mentionsValue: 5300 },
  ],
};

export const TRENDING_CONVERSATIONS = {
  title: "Trending Conversations",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  footerLabel: "View all conversations",
  rows: [
    { id: "btc-q3", title: "Bitcoin price prediction for Q3 2024", icon: "bitcoin", category: "Crypto", platform: "X", mentions: "24.6K", mentionsValue: 24600, delta: "120%", trend: "up", hoursAgo: 3 },
    { id: "eth-etf-defi", title: "Ethereum ETF impact on DeFi", icon: "ethereum", category: "DeFi", platform: "Reddit", mentions: "18.9K", mentionsValue: 18900, delta: "89%", trend: "up", hoursAgo: 5 },
    { id: "ai-narrative", title: "AI tokens are the next big narrative", icon: "ai", category: "AI", platform: "X", mentions: "15.2K", mentionsValue: 15200, delta: "76%", trend: "up", hoursAgo: 8 },
    { id: "l2-airdrops", title: "Layer 2 airdrop farming is oversaturated?", icon: "layers", category: "Crypto", platform: "Discord", mentions: "11.8K", mentionsValue: 11800, delta: "22%", trend: "down", hoursAgo: 12 },
    { id: "sec-crypto", title: "SEC vs Crypto: what's next?", icon: "regulation", category: "Macro", platform: "Telegram", mentions: "9.4K", mentionsValue: 9400, delta: "34%", trend: "up", hoursAgo: 18 },
  ],
};

export const SENTIMENT_BY_CATEGORY = {
  title: "Sentiment By Category",
  viewAllHref: ROUTES.GLOBAL_SENTIMENT,
  columns: { category: "Category", breakdown: "Bullish / Neutral / Bearish", sentiment: "Sentiment" },
  rows: [
    { id: "infrastructure", label: "Infrastructure", category: "Infrastructure", icon: "infrastructure", bullish: 71, neutral: 22, bearish: 7, sentiment: "bullish" },
    { id: "defi", label: "DeFi", category: "DeFi", icon: "defi", bullish: 71, neutral: 22, bearish: 7, sentiment: "bullish" },
    { id: "ai-data", label: "AI & Data", category: "AI", icon: "ai", bullish: 68, neutral: 23, bearish: 9, sentiment: "bullish" },
    { id: "nft-gaming", label: "NFT & Gaming", category: "NFT & Gaming", icon: "gaming", bullish: 55, neutral: 28, bearish: 17, sentiment: "neutral" },
    { id: "memecoins", label: "Memecoins", category: "Memecoins", icon: "memecoins", bullish: 32, neutral: 23, bearish: 45, sentiment: "bearish" },
  ],
};

export const TOP_INFLUENCERS = {
  title: "Top Influencers",
  viewAllHref: ROUTES.INTELLIGENCE_RANKINGS,
  columns: { influencer: "Influencer", sentiment: "Sentiment", reach: "Reach (24h)", engagement: "Engagement" },
  rows: [
    { id: "cryptonova", handle: "@CryptoNova", initials: "CN", category: "Crypto", platform: "X", sentiment: "bullish", reach: "1.2M", reachValue: 1200000, engagement: "45.3K", engagementValue: 45300 },
    { id: "defi-monk", handle: "@DeFi_Monk", initials: "DM", category: "DeFi", platform: "X", sentiment: "bullish", reach: "856K", reachValue: 856000, engagement: "32.1K", engagementValue: 32100 },
    { id: "web3-wizard", handle: "@Web3_Wizard", initials: "WW", category: "AI", platform: "Farcaster", sentiment: "neutral", reach: "654K", reachValue: 654000, engagement: "18.7K", engagementValue: 18700 },
    { id: "bearmarketbro", handle: "@BearMarketBro", initials: "BB", category: "Crypto", platform: "Reddit", sentiment: "bearish", reach: "512K", reachValue: 512000, engagement: "16.4K", engagementValue: 16400 },
    { id: "chain-analyst", handle: "@Chain_Analyst", initials: "CA", category: "Infrastructure", platform: "Telegram", sentiment: "neutral", reach: "498K", reachValue: 498000, engagement: "14.2K", engagementValue: 14200 },
  ],
};

export const COMMUNITY_SIGNAL_ICON_MAP = {
  "rising-support": LuThumbsUp,
  "growing-opposition": LuThumbsDown,
  "trending-narrative": LuMessagesSquare,
  "new-interest": LuSparkles,
};

export const COMMUNITY_SIGNALS = {
  title: "Community Signals",
  infoLabel: "Signals detected automatically from social activity",
  subtitle: "Real-time signals detected from social activity and community behavior.",
  viewAllLabel: "View all signals",
  viewAllHref: ROUTES.AI_INSIGHTS,
  items: [
    { id: "rising-support", title: "Rising Support", subject: "for Ethereum Restaking", stat: "Mentions up 156% in last 24h", tag: "High conviction", tone: "verify", sparkline: [24, 29, 32, 42, 47, 47, 57, 49, 57, 65, 70, 82, 82, 87] },
    { id: "growing-opposition", title: "Growing Opposition", subject: "to Gas Fee Increases", stat: "Negative sentiment up 89%", tag: "Watch closely", tone: "danger", sparkline: [27, 38, 31, 42, 44, 44, 47, 48, 49, 60, 63, 63, 75, 77] },
    { id: "trending-narrative", title: "Trending Narrative", subject: "AI + Blockchain Convergence", stat: "Engagement up 112%", tag: "Strong momentum", tone: "purple", sparkline: [29, 31, 34, 43, 37, 39, 55, 52, 73, 67, 82, 74, 76, 93] },
    { id: "new-interest", title: "New Interest", subject: "in Modular Blockchains", stat: "Mentions up 78%", tag: "Early signal", tone: "blue", sparkline: [28, 25, 41, 46, 45, 55, 59, 48, 63, 68, 71, 69, 77, 82] },
  ],
};
