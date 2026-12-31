import { ROUTES } from "./routes";

export const SOCIAL_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Social Intelligence" },
  ],
  eyebrow: "SOCIAL INTELLIGENCE",
  title: "Votes & Social Intelligence",
  description:
    "Real-time social signals, community votes and sentiment across Web2 and Web3. Discover what people are thinking, what they want to happen, and how community opinion is evolving.",
  image: { src: "/images/social-intelligence-hero-v2.jpg", width: 1200, height: 800 },
  features: [
    { label: "Community Votes", icon: "thumbUp", color: "#10b981" },
    { label: "Social Signals", icon: "users", color: "#a855f7" },
    { label: "Sentiment Analysis", icon: "heart", color: "#38bdf8" },
    { label: "Trend Detection", icon: "trendUp", color: "#c084fc" },
    { label: "Web2 + Web3", icon: "globe", color: "#22d3ee" },
  ],
};

/** Stat id → illustration name (tone comes from the stat). */
export const SOCIAL_STAT_ILLUSTRATIONS = {
  "total-mentions": "chat",
  "positive-mentions": "thumb-up",
  "neutral-mentions": "chat-dots",
  "negative-mentions": "thumb-down",
  engagement: "users",
  "unique-authors": "user",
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
    delta: "6.8%",
    trend: "up",
    tone: "verify",
    sparkline: [37, 34, 49, 48, 51, 52, 61, 52, 61, 56, 62, 66, 61, 59, 68, 75, 75, 74],
  },
  {
    id: "neutral-mentions",
    label: "Neutral Mentions",
    value: "25.1%",
    delta: "3.3%",
    trend: "up",
    tone: "muted",
    sparklineTone: "neutral",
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
    label: "Votes (24h)",
    value: "1.92M",
    delta: "18.3%",
    trend: "up",
    tone: "purple",
    sparkline: [41, 47, 41, 53, 51, 45, 60, 51, 50, 50, 61, 58, 75, 78, 66, 67, 78, 73],
  },
  {
    id: "unique-authors",
    label: "Unique Authors",
    value: "98.7K",
    delta: "19.2%",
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
  { id: "votes", label: "Votes", href: "#supported-topics" },
  { id: "influencers", label: "Influencers", href: "#top-influencers" },
  { id: "signals", label: "Signals", href: "#community-signals" },
  { id: "engagement", label: "Engagement", href: "#opposed-topics" },
];

export const SOCIAL_FILTERS_LABEL = "Filters";

/** Toolbar filters. They narrow the topic, conversation, category and influencer lists below. */
export const SOCIAL_FILTERS = {
  searchPlaceholder: "Search topics, hashtags or keywords...",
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
  title: "Social Sentiment Over Time",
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
        positive: [41.6, 37.5, 40.6, 42.3, 44, 39.5, 37.7, 38.7, 40.2, 45.1, 47.8, 48.9, 47.6, 48.7, 49.5, 49.1, 49.8, 48.5, 48.9, 50.6, 49.5, 49.2, 45.9, 47, 48.1, 48.5, 48.4, 48.8, 44.4, 44, 46.6, 46.9, 48.1, 44.7, 41.3, 39.7, 39.5, 42.2, 43.5, 43.7, 40.9, 39.9, 40.5, 43.6, 47.5, 49.5, 48.1, 47.9, 50, 50.9, 52.5, 53.1, 51.3, 52.8, 52.3, 49.4],
        neutral: [32.3, 32.8, 33.3, 31.3, 29.6, 33.4, 36.9, 35.5, 38.7, 36.9, 30.8, 29.8, 30.4, 25.4, 28.3, 29.7, 24.9, 26.7, 28.7, 25.8, 27.8, 28.4, 29.2, 25.2, 24.5, 22.3, 22.9, 27.9, 31.2, 31.9, 33.4, 33.8, 32.9, 35.6, 35.3, 33.4, 34.7, 32.3, 28.8, 30.5, 32, 32.4, 34.7, 35.7, 29.6, 25.9, 26, 24.1, 23, 26, 23.2, 22.6, 27.5, 26.5, 26.9, 31.1],
        negative: [12.2, 13.7, 11.5, 13.3, 13.4, 11.6, 10.4, 11.5, 8.7, 8.4, 11.3, 10.3, 11.7, 15.6, 12.3, 11.6, 14.8, 11.1, 8.7, 10.2, 9.2, 9.6, 10.8, 11.7, 11.9, 14.2, 15.4, 12.6, 11.9, 11.2, 9.5, 10.3, 9.6, 9.9, 11.7, 14, 12.2, 13.6, 15, 11.6, 10.6, 10.6, 8.6, 7.8, 10.3, 11.1, 11.2, 14.3, 15.4, 13.5, 14.2, 13.4, 9.2, 8.9, 10.7, 8.8],
      },
    },
    "30D": {
      xLabels: ["Apr 15", "Apr 20", "Apr 25", "Apr 30", "May 5", "May 10", "May 14"],
      series: {
        positive: [46.4, 48.6, 47.9, 51.9, 53.1, 56.3, 50.4, 48.5, 48.6, 47.5, 50.7, 48.9, 45.3, 43.4, 41.1, 41.7, 44, 43.8, 45.3, 43.6, 42.3, 45.1, 44.9, 45.3, 44.2, 46.8, 44.9, 45.4, 43.8, 43.6, 44.6, 44.5, 48.7, 49, 47.4, 46.2, 47.5, 49.5, 52.6, 54.2, 54, 51.5, 48.4, 47.7, 47.2, 47, 45.5, 43.9, 40, 37.1, 39.7, 38.4, 41.7, 40.1, 40.5, 42.1],
        neutral: [28.3, 29.7, 29, 26.1, 29.6, 25.9, 28.5, 30.4, 26.7, 23.9, 24.5, 24.7, 24.9, 28.1, 32.6, 33.1, 34, 35.3, 29.9, 32.2, 34.7, 31.6, 32.4, 33.6, 31.9, 31, 33.2, 33.5, 34, 33.3, 29.2, 25.8, 23.7, 23.9, 23.5, 26.4, 26.6, 25.5, 27.7, 27.2, 26.1, 27.4, 29.4, 28.4, 27.5, 30.3, 27.9, 30.8, 36, 38.4, 37.1, 38.2, 33.9, 30.9, 31.8, 30.9],
        negative: [13.7, 10.8, 11.6, 10.6, 7.2, 9.3, 9.9, 9.1, 11.5, 15.4, 12.9, 13.1, 14.9, 12, 9.8, 10.2, 9.2, 8.3, 12.5, 10.8, 11.4, 14.7, 14.4, 12.1, 13.2, 11.2, 9.5, 10.4, 9.4, 8.7, 10.7, 13.3, 12.6, 12.7, 15, 12.9, 11.6, 12.2, 8.7, 8.9, 11.4, 11.1, 11.1, 13.3, 14.7, 11.9, 13.7, 12.2, 9.7, 9, 9.9, 9.1, 9.6, 13, 12.4, 13.2],
      },
    },
    "90D": {
      xLabels: ["Feb 14", "Feb 28", "Mar 14", "Mar 28", "Apr 11", "Apr 25", "May 14"],
      series: {
        positive: [43.8, 40.8, 41.7, 43, 40.9, 40.7, 41.2, 43.8, 47.9, 50.8, 52.2, 49.4, 50.8, 49.7, 54.3, 55, 54.1, 49.4, 46.2, 46.1, 45.2, 47.2, 46.4, 43.2, 40.8, 37.5, 40.5, 41.4, 42.8, 40.8, 43.1, 42.7, 43, 46.5, 46.4, 49.2, 48, 49.7, 49.3, 46.6, 45.6, 45.3, 47.7, 50, 49.9, 49, 46.5, 45, 47.9, 49.4, 50.3, 48.8, 46.2, 43, 46, 44.3],
        neutral: [29.9, 30.6, 30.1, 32.1, 33.3, 36.1, 33.8, 29.7, 25.9, 26.8, 23.5, 25.3, 25.6, 24.6, 21.7, 24.8, 26.1, 29.6, 31.9, 31, 29.8, 30.7, 26.7, 26.7, 29.1, 35, 34.5, 35.1, 35, 34.5, 34.3, 37.1, 35, 31.3, 31.3, 26.4, 26.1, 28, 28.2, 28.3, 31.3, 30.1, 25.1, 23.1, 25.3, 21.9, 25.2, 26.9, 25.6, 27.8, 30.6, 31.5, 34.4, 37.9, 33.1, 33.9],
        negative: [14.2, 13.7, 13.1, 11.4, 12.1, 8.4, 9, 10.4, 11.3, 10.6, 14.2, 14.5, 12.1, 14.1, 14, 10.7, 11, 9.5, 8.7, 10.7, 11.9, 10.5, 13.3, 15, 14, 11.3, 11.8, 10.3, 9.3, 10.7, 9, 9.2, 11.8, 13.2, 13, 14.1, 13.9, 10.2, 11.1, 11.9, 8.1, 8.9, 11.8, 11.4, 11.1, 14.9, 13.4, 12.9, 13.7, 11.5, 10, 10, 8.7, 7.9, 11.8, 11.9],
      },
    },
    "1Y": {
      xLabels: ["Jun", "Aug", "Oct", "Dec", "Feb", "Apr", "May"],
      series: {
        positive: [46.4, 46.4, 44.6, 43.6, 41.4, 39.4, 38.4, 37.8, 40.9, 41.5, 42.3, 41.1, 41.3, 44.5, 47.9, 52.6, 52.1, 51.9, 51.1, 52, 52.2, 55.3, 54.8, 52.2, 45.2, 43.5, 45.5, 44.6, 45.2, 41.3, 41.3, 40.2, 41.6, 41.4, 42.8, 45.4, 43.8, 46.8, 44.1, 45.2, 45.1, 44.8, 46.8, 47.5, 47.4, 46.2, 42.6, 44.5, 46.2, 49.4, 49.5, 52.5, 48.1, 46.3, 49.7, 51.6],
        neutral: [32.2, 28.8, 30.3, 34.2, 39.3, 37.9, 37.9, 36.8, 32.1, 29.5, 31.6, 29.6, 30.1, 30.5, 29.6, 27.6, 31.4, 27.4, 28.2, 28.2, 24.3, 21.4, 21.7, 22.2, 25.7, 30.8, 32.4, 31.2, 30.3, 33.3, 32.1, 33.7, 33.7, 33.6, 32.1, 32.4, 31.9, 32.9, 37.7, 35.3, 32.8, 34.3, 29.4, 26.7, 27.4, 27.5, 27, 27.6, 29.2, 24.6, 27.5, 26.6, 26.5, 28.9, 28.8, 25.7],
        negative: [11.6, 13.3, 13.4, 10.9, 8.3, 9.8, 8.5, 9, 11.8, 13.5, 12.2, 15.2, 14.1, 10.5, 10.7, 10.2, 7.1, 10, 10.5, 9.5, 13.2, 14.4, 13.8, 14, 14.1, 10.2, 8.7, 10.1, 9.6, 8.9, 11.4, 11, 11.6, 14.2, 13.1, 11.2, 12, 11.2, 8.5, 9.7, 11.3, 8.8, 10.5, 13.3, 12, 13.4, 14.4, 11.4, 9.5, 11.8, 9.4, 8.7, 11.5, 11.8, 10, 13.4],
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

/** Signal id → illustration name (tone comes from the signal). */
export const COMMUNITY_SIGNAL_ILLUSTRATIONS = {
  "rising-support": "thumb-up",
  "growing-opposition": "trend-up",
  "trending-narrative": "megaphone",
  "new-interest": "sparkles",
};

export const COMMUNITY_SIGNALS = {
  title: "Community Votes & Social Signals",
  infoLabel: "Signals detected automatically from social activity",
  subtitle: "Real-time community voting, social activity and narrative signals from across Web2 and Web3.",
  viewAllLabel: "View all signals",
  viewAllHref: ROUTES.AI_INSIGHTS,
  items: [
    { id: "rising-support", title: "Rising Support", subject: "for Ethereum Restaking", stat: "Mentions: 19.5K | Votes: 241K", tag: "+86%", tone: "verify", sparkline: [24, 29, 32, 42, 47, 47, 57, 49, 57, 65, 70, 82, 82, 87] },
    { id: "growing-opposition", title: "Growing Opposition", subject: "to Gas Fee Increases", stat: "Mentions: 14.1K | Votes: 98K", tag: "+58%", tone: "orange", sparkline: [27, 38, 31, 42, 44, 44, 47, 48, 49, 60, 63, 63, 75, 77] },
    { id: "trending-narrative", title: "Trending Narrative", subject: "AI + Blockchain Convergence", stat: "Mentions: 12.9K | Votes: 172K", tag: "+112%", tone: "purple", sparkline: [29, 31, 34, 43, 37, 39, 55, 52, 73, 67, 82, 74, 76, 93] },
    { id: "new-interest", title: "New Interest", subject: "in Modular Blockchains", stat: "Mentions: 9.7K | Votes: 64K", tag: "+67%", tone: "blue", sparkline: [28, 25, 41, 46, 45, 55, 59, 48, 63, 68, 71, 69, 77, 82] },
  ],
};
