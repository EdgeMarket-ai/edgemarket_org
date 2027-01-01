import { ROUTES } from "./routes";

export const TRENDING_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Trending Markets" },
  ],
  eyebrow: "TRENDING MARKETS",
  title: "Trending Markets",
  subtitle:
    "Discover the most active prediction markets, rising topics and fast-growing opportunities across EdgeMarket, GatePredict and leading external platforms.",
  image: {
    src: "/images/trending-markets-hero.jpg",
    width: 1200,
    height: 800,
  },
  features: [
    { label: "Live Markets", icon: "zap", color: "#22d3ee" },
    { label: "Cross-Platform", icon: "layers", color: "#a855f7" },
    { label: "Real Activity", icon: "bars", color: "#38bdf8" },
    { label: "Community Driven", icon: "users", color: "#c084fc" },
    { label: "AI Market Intelligence", icon: "shieldCheck", color: "#10b981" },
  ],
};

export const TRENDING_STATS = [
  {
    id: "active-markets",
    label: "Active Markets",
    value: "1,248",
    change: "+12.5% (24h)",
    icon: "layers",
    tone: "cyan",
    color: "#22d3ee",
  },
  {
    id: "total-volume",
    label: "Total Volume (24h)",
    value: "$48.32M",
    change: "+14.8% (24h)",
    icon: "coins",
    tone: "purple",
    color: "#a855f7",
  },
  {
    id: "active-participants",
    label: "Active Participants",
    value: "154K",
    change: "+9.3% (24h)",
    icon: "users",
    tone: "verify",
    color: "#10b981",
  },
  {
    id: "predictions",
    label: "Predictions (24h)",
    value: "284K",
    change: "+15.2% (24h)",
    icon: "trendUp",
    tone: "blue",
    color: "#38bdf8",
  },
  {
    id: "avg-conviction",
    label: "Average Conviction",
    value: "61.2%",
    change: "+3.7% (24h)",
    icon: "target",
    tone: "gold",
    color: "#f59e0b",
  },
];

export const TRENDING_TABS = [
  { id: "markets", label: "Markets", href: "#markets" },
  { id: "topics", label: "Topics", href: "#hot-right-now" },
  { id: "categories", label: "Categories", href: "#trending-by-category" },
  { id: "platforms", label: "Platforms", href: "#top-platforms" },
  { id: "insights", label: "Insights", href: "#trending-intelligence" },
];

export const TRENDING_SOURCE_PILLS = [
  { value: "all", label: "All Sources", icon: null },
  { value: "EdgeMarket Web2", label: "EdgeMarket Web2", icon: "monitor" },
  { value: "EdgeMarket Web3", label: "EdgeMarket Web3", icon: "box" },
  { value: "GatePredict", label: "GatePredict", icon: "gatepredict" },
  { value: "External", label: "External", icon: "globe" },
];

/** Market category → badge tone. */
export const CATEGORY_TONES = {
  Crypto: "blue",
  Markets: "cyan",
  AI: "purple",
  Macro: "orange",
  DeFi: "indigo",
};

/** Platform → badge tone. */
export const PLATFORM_TONES = {
  GatePredict: "purple",
  "EdgeMarket Web3": "verify",
  "EdgeMarket Web2": "blue",
  External: "muted",
};

export const TRENDING_FILTERS = {
  searchPlaceholder: "Search markets or questions...",
  categories: [
    { value: "all", label: "All Categories" },
    { value: "Crypto", label: "Crypto" },
    { value: "Markets", label: "Markets" },
    { value: "AI", label: "AI" },
    { value: "Macro", label: "Macro" },
  ],
  platforms: [
    { value: "all", label: "All Platforms" },
    { value: "GatePredict", label: "GatePredict" },
    { value: "EdgeMarket Web3", label: "EdgeMarket Web3" },
    { value: "EdgeMarket Web2", label: "EdgeMarket Web2" },
    { value: "External", label: "External" },
  ],
  windows: [
    { value: "24", label: "24h" },
    { value: "168", label: "7d" },
    { value: "720", label: "30d" },
  ],
  defaultWindow: "24",
  sorts: [
    { value: "activity", label: "Sort: Activity" },
    { value: "volume", label: "Sort: Volume" },
    { value: "participants", label: "Sort: Participants" },
    { value: "conviction", label: "Sort: Conviction" },
    { value: "ending", label: "Sort: Ending Soon" },
  ],
};

export const TRENDING_TABLE = {
  caption: "Trending prediction markets",
  columns: {
    rank: "#",
    market: "Market / Question",
    platform: "Platform",
    category: "Category",
    conviction: "Conviction (YES)",
    activity: "Activity (24h)",
    volume: "Volume (24h)",
    participants: "Participants",
    trend: "Trend (24h)",
    endsIn: "Ends In",
  },
  emptyLabel: "No markets match your filters.",
  totalMarkets: 1248,
  pageSize: 5,
};

/** Sample markets for the Trending Markets table (replace with API data). */
export const TRENDING_MARKETS_ROWS = [
  {
    id: "btc-100k",
    question: "Bitcoin above $100K by Jun 30, 2027?",
    icon: "bitcoin",
    category: "Crypto",
    platform: "GatePredict",
    activity: "12.4K",
    activityValue: 12400,
    volume: "$1.24M",
    volumeValue: 1240000,
    participants: "8.7K",
    participantsValue: 8700,
    conviction: 72,
    sparkline: [40, 44, 42, 48, 46, 52, 50, 56, 53, 58, 62, 60, 66, 63, 70, 74, 69, 78],
    trendTone: "verify",
    endsIn: "46d 12h",
    endsInDays: 46.5,
  },
  {
    id: "eth-etf",
    question: "Ethereum ETF approval in May 2027?",
    icon: "ethereum",
    category: "Markets",
    platform: "EdgeMarket Web3",
    activity: "8.7K",
    activityValue: 8700,
    volume: "$854K",
    volumeValue: 854000,
    participants: "6.1K",
    participantsValue: 6100,
    conviction: 65,
    sparkline: [38, 41, 40, 45, 43, 48, 47, 52, 49, 54, 58, 55, 60, 59, 64, 68, 63, 70],
    trendTone: "verify",
    endsIn: "22d 5h",
    endsInDays: 22.2,
  },
  {
    id: "sol-200",
    question: "Solana breaks $200 in Q2 2027?",
    icon: "solana",
    category: "Crypto",
    platform: "EdgeMarket Web2",
    activity: "6.1K",
    activityValue: 6100,
    volume: "$612K",
    volumeValue: 612000,
    participants: "4.3K",
    participantsValue: 4300,
    conviction: 61,
    sparkline: [36, 40, 38, 43, 41, 46, 44, 49, 47, 51, 55, 52, 57, 56, 60, 64, 60, 66],
    trendTone: "verify",
    endsIn: "28d 8h",
    endsInDays: 28.3,
  },
  {
    id: "ai-tokens",
    question: "AI tokens market cap > $50B in 2027?",
    icon: "ai",
    category: "AI",
    platform: "GatePredict",
    activity: "5.3K",
    activityValue: 5300,
    volume: "$412K",
    volumeValue: 412000,
    participants: "3.7K",
    participantsValue: 3700,
    conviction: 58,
    sparkline: [34, 38, 36, 40, 39, 43, 41, 46, 44, 48, 51, 49, 53, 52, 56, 59, 56, 62],
    trendTone: "verify",
    endsIn: "198d 10h",
    endsInDays: 198.4,
  },
  {
    id: "us-rate-cut",
    question: "US rate cut before July 2027?",
    icon: "macro",
    category: "Macro",
    platform: "External",
    activity: "4.6K",
    activityValue: 4600,
    volume: "$486K",
    volumeValue: 486000,
    participants: "3.2K",
    participantsValue: 3200,
    conviction: 53,
    sparkline: [62, 58, 60, 54, 57, 50, 52, 46, 49, 44, 47, 42, 45, 40, 43, 39, 41, 36],
    trendTone: "danger",
    endsIn: "51d 3h",
    endsInDays: 51.1,
  },
];

export const TRENDING_BY_CATEGORY = {
  title: "Trending by Category",
  viewAllHref: ROUTES.INTELLIGENCE_RANKINGS,
  columns: {
    category: "Category",
    markets: "Markets",
    volume: "Volume (24h)",
    change: "Change",
  },
  rows: [
    { id: "crypto", label: "Crypto", icon: "crypto", tone: "blue", markets: "568", volume: "$22.45M", change: "16.3%" },
    { id: "defi", label: "DeFi", icon: "defi", tone: "purple", markets: "312", volume: "$12.18M", change: "13.2%" },
    { id: "ai-data", label: "AI & Data", icon: "ai", tone: "verify", markets: "184", volume: "$6.72M", change: "21.5%" },
    { id: "macro", label: "Macro", icon: "macro", tone: "orange", markets: "96", volume: "$3.21M", change: "8.7%" },
    { id: "nft-gaming", label: "NFT & Gaming", icon: "gaming", tone: "purple", markets: "64", volume: "$1.76M", change: "6.4%" },
    { id: "memecoins", label: "Memecoins", icon: "memecoins", tone: "orange", markets: "24", volume: "$859K", change: "11.2%" },
  ],
};

export const ACTIVITY_HEATMAP = {
  title: "Activity Heatmap",
  viewAllLabel: "View full map",
  viewAllHref: ROUTES.GLOBAL_SENTIMENT,
  hotspots: [
    { id: "us-west", lon: -121, lat: 38, intensity: 1, tone: "orange" },
    { id: "us-east", lon: -78, lat: 40, intensity: 0.75, tone: "blue" },
    { id: "south-america", lon: -55, lat: -15, intensity: 0.65, tone: "blue" },
    { id: "europe", lon: 6, lat: 50, intensity: 0.95, tone: "orange" },
    { id: "africa", lon: 18, lat: 2, intensity: 0.5, tone: "blue" },
    { id: "south-asia", lon: 78, lat: 22, intensity: 0.7, tone: "orange" },
    { id: "east-asia", lon: 119, lat: 33, intensity: 1, tone: "orange" },
    { id: "australia", lon: 148, lat: -30, intensity: 0.5, tone: "blue" },
  ],
  regionsTitle: "Top Regions (24h)",
  regions: [
    { rank: 1, name: "North America", share: 28.4 },
    { rank: 2, name: "Asia", share: 26.7 },
    { rank: 3, name: "Europe", share: 22.1 },
    { rank: 4, name: "South America", share: 12.6 },
    { rank: 5, name: "Africa", share: 10.2 },
  ],
};

export const TOP_PLATFORMS = {
  title: "Top Platforms",
  viewAllHref: ROUTES.INTELLIGENCE_RANKINGS,
  columns: {
    platform: "Platform",
    markets: "Markets",
    volume: "Volume (24h)",
    share: "Share",
  },
  rows: [
    { id: "gatepredict", label: "GatePredict", icon: "gatepredict", markets: "482", volume: "$18.24M", share: "37.8%" },
    { id: "edgemarket-web3", label: "EdgeMarket Web3", icon: "edgemarket", markets: "312", volume: "$12.16M", share: "25.2%" },
    { id: "edgemarket-web2", label: "EdgeMarket Web2", icon: "edgemarket", markets: "184", volume: "$6.73M", share: "13.9%" },
    { id: "polymarket", label: "Polymarket", icon: "polymarket", markets: "96", volume: "$3.21M", share: "6.6%" },
    { id: "gnosis", label: "Gnosis", icon: "gnosis", markets: "74", volume: "$2.48M", share: "5.1%" },
    { id: "other", label: "Other", icon: "other-platforms", markets: "174", volume: "$8.78M", share: "11.4%" },
  ],
};

export const HOT_RIGHT_NOW = {
  title: "Hot Right Now",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  columns: {
    rank: "#",
    markets: "Markets",
    change: "Change",
  },
  rows: [
    { id: "sec-crypto", question: "SEC vs Crypto: what's next?", activity: "24.6K", delta: "34%" },
    { id: "ton-tvl", question: "TON ecosystem TVL > $1B in 2027?", activity: "18.9K", delta: "28%" },
    { id: "starship", question: "Will SpaceX launch Starship 5 before June 2027?", activity: "16.2K", delta: "23%" },
    { id: "apple-ai", question: "Will Apple integrate AI features in iOS 19?", activity: "13.4K", delta: "21%" },
    { id: "base-tvl", question: "Base network TVL > $5B in 2027?", activity: "12.1K", delta: "19%" },
  ],
};

export const FASTEST_GROWING = {
  title: "Fastest Growing Markets",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  columns: {
    rank: "#",
    market: "Market / Question",
    growth: "Growth (24h)",
    activity: "Activity",
  },
  rows: [
    { id: "meme-scams", question: "Meme Coin Scams", growth: "457%", activity: "890" },
    { id: "modular", question: "Modular blockchain adoption?", growth: "312%", activity: "720" },
    { id: "runes", question: "Bitcoin Runes volume > $1B?", growth: "298%", activity: "610" },
    { id: "eigenlayer", question: "EigenLayer TVL > $15B?", growth: "276%", activity: "540" },
    { id: "zk-proofs", question: "ZK proofs in production at scale by 2027?", growth: "265%", activity: "480" },
  ],
};

export const TRENDING_INTELLIGENCE = {
  title: "Market Intelligence Insights",
  features: [
    "AI-detected markets with unusual activity",
    "Rising topics across multiple platforms",
    "Significant changes in community conviction",
    "Divergence between community and liquidity pricing",
    "Emerging narratives to watch",
  ],
  ctaLabel: "Explore Trending Intelligence",
  href: ROUTES.PREDICTION_INTELLIGENCE,
};
