import {
  LuCircleDollarSign,
  LuCircleGauge,
  LuDiamond,
  LuTrendingUp,
  LuUsersRound,
} from "react-icons/lu";
import { ROUTES } from "./routes";

export const TRENDING_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Trending Markets" },
  ],
  title: "Trending Markets",
  tagline: "The most active prediction markets and subjects right now",
  description:
    "Real-time ranking of markets by activity, participation and community interest across Web3.",
  image: { src: "/images/social-rocket.png", width: 1200, height: 664 },
  imageClassName: "lg:w-72 xl:w-96 2xl:w-104",
  imageSizes: "(min-width: 1536px) 416px, (min-width: 1280px) 384px, 288px",
  imageFrom: "lg",
};

export const TRENDING_STAT_ICON_MAP = {
  "active-markets": LuDiamond,
  "total-volume": LuCircleDollarSign,
  "total-participants": LuUsersRound,
  predictions: LuTrendingUp,
  "avg-conviction": LuCircleGauge,
};

export const TRENDING_STATS = [
  { id: "active-markets", label: "Active Markets", value: "1,248", delta: "12.5%", trend: "up", tone: "blue" },
  { id: "total-volume", label: "Total Volume (24h)", value: "$48.32M", delta: "14.8%", trend: "up", tone: "purple" },
  { id: "total-participants", label: "Total Participants (24h)", value: "154K", delta: "9.3%", trend: "up", tone: "orange" },
  { id: "predictions", label: "Predictions (24h)", value: "284K", delta: "15.2%", trend: "up", tone: "blue" },
  { id: "avg-conviction", label: "Avg. Conviction", value: "61.2%", delta: "3.7%", trend: "up", tone: "verify" },
];

export const TRENDING_STAT_CAPTION = "vs yesterday";

/** In-page section tabs; each one scrolls to its section. */
export const TRENDING_TABS = [
  { id: "markets", label: "Markets", href: "#markets" },
  { id: "subjects", label: "Subjects", href: "#trending-by-category" },
  { id: "categories", label: "Categories", href: "#top-platforms" },
];

export const TRENDING_FILTERS_LABEL = "Filters";

/** Market category → badge tone. */
export const CATEGORY_TONES = {
  Crypto: "blue",
  DeFi: "blue",
  AI: "verify",
  Macro: "orange",
};

export const TRENDING_FILTERS = {
  searchPlaceholder: "Search markets or questions...",
  categories: [
    { value: "all", label: "All Categories" },
    { value: "Crypto", label: "Crypto" },
    { value: "DeFi", label: "DeFi" },
    { value: "AI", label: "AI" },
    { value: "Macro", label: "Macro" },
  ],
  platforms: [
    { value: "all", label: "All Platforms" },
    { value: "Polymarket", label: "Polymarket" },
    { value: "EdgeMarket", label: "EdgeMarket" },
    { value: "Gnosis", label: "Gnosis" },
    { value: "Augur", label: "Augur" },
  ],
  windows: [
    { value: "24", label: "24h" },
    { value: "168", label: "7d" },
    { value: "720", label: "30d" },
  ],
  defaultWindow: "24",
  sorts: [
    { value: "activity", label: "Sort by: Activity" },
    { value: "volume", label: "Sort by: Volume" },
    { value: "participants", label: "Sort by: Participants" },
    { value: "conviction", label: "Sort by: Conviction" },
    { value: "ending", label: "Sort by: Ending Soon" },
  ],
};

export const TRENDING_TABLE = {
  caption: "Trending prediction markets",
  columns: {
    rank: "#",
    market: "Market / Question",
    category: "Category",
    activity: "Activity",
    volume: "Volume (24h)",
    participants: "Participants",
    conviction: "Conviction",
    trend: "24h Trend",
    endsIn: "Ends In",
  },
  activityInfo: "Predictions placed in the last 24 hours",
  emptyLabel: "No markets match your filters.",
  totalMarkets: 1248,
  pageSize: 8,
};

/** Sample first page of markets (replace with API data). `topic` is the caption under the question. */
export const TRENDING_MARKETS_ROWS = [
  {
    id: "btc-100k",
    question: "Bitcoin above $100K by Jun 30, 2024?",
    icon: "bitcoin",
    topic: "Crypto",
    category: "Crypto",
    platform: "Polymarket",
    activity: "12.4K",
    activityValue: 12400,
    delta: "24%",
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
    question: "Ethereum ETF approval in May 2024?",
    icon: "ethereum",
    topic: "Crypto",
    category: "DeFi",
    platform: "EdgeMarket",
    activity: "8.7K",
    activityValue: 8700,
    delta: "18%",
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
    question: "Solana breaks $200 in Q2 2024?",
    icon: "solana",
    topic: "Crypto",
    category: "Crypto",
    platform: "Polymarket",
    activity: "6.1K",
    activityValue: 6100,
    delta: "15%",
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
    question: "AI tokens market cap > $50B in 2024?",
    icon: "ai",
    topic: "AI",
    category: "AI",
    platform: "Gnosis",
    activity: "5.3K",
    activityValue: 5300,
    delta: "12%",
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
    question: "US rate cut before July 2024?",
    icon: "macro",
    topic: "Macro",
    category: "Macro",
    platform: "Augur",
    activity: "4.6K",
    activityValue: 4600,
    delta: "9%",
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
  {
    id: "eth-restaking",
    question: "Will ETH restaking TVL exceed $20B in 2024?",
    icon: "defi",
    topic: "DeFi",
    category: "DeFi",
    platform: "EdgeMarket",
    activity: "4.2K",
    activityValue: 4200,
    delta: "8%",
    volume: "$298K",
    volumeValue: 298000,
    participants: "2.8K",
    participantsValue: 2800,
    conviction: 66,
    sparkline: [35, 39, 37, 42, 40, 45, 43, 48, 46, 50, 54, 51, 56, 55, 59, 63, 59, 65],
    trendTone: "verify",
    endsIn: "163d 6h",
    endsInDays: 163.3,
  },
  {
    id: "btc-etf-inflows",
    question: "Bitcoin spot ETF net inflows > $10B in Q2?",
    icon: "bitcoin",
    topic: "Crypto",
    category: "Crypto",
    platform: "Polymarket",
    activity: "3.8K",
    activityValue: 3800,
    delta: "7%",
    volume: "$374K",
    volumeValue: 374000,
    participants: "2.6K",
    participantsValue: 2600,
    conviction: 60,
    sparkline: [37, 40, 39, 43, 42, 46, 44, 48, 47, 51, 54, 52, 56, 55, 58, 62, 59, 64],
    trendTone: "verify",
    endsIn: "59d 11h",
    endsInDays: 59.5,
  },
  {
    id: "l2-tvl",
    question: "Will Layer 2 TVL exceed $50B in 2024?",
    icon: "defi",
    topic: "DeFi",
    category: "DeFi",
    platform: "Gnosis",
    activity: "3.2K",
    activityValue: 3200,
    delta: "6%",
    volume: "$256K",
    volumeValue: 256000,
    participants: "2.2K",
    participantsValue: 2200,
    conviction: 55,
    sparkline: [33, 37, 35, 39, 38, 42, 40, 44, 43, 47, 50, 48, 52, 51, 55, 58, 55, 60],
    trendTone: "verify",
    endsIn: "172d 4h",
    endsInDays: 172.2,
  },
];

export const TRENDING_BY_CATEGORY = {
  title: "Trending by Category",
  viewAllHref: ROUTES.INTELLIGENCE_RANKINGS,
  columns: {
    category: "Category",
    markets: "Active Markets",
    volume: "Volume (24h)",
    change: "24h Change",
  },
  rows: [
    { id: "crypto", label: "Crypto", icon: "crypto", tone: "blue", markets: "568", volume: "$22.45M", change: "16.3%" },
    { id: "defi", label: "DeFi", icon: "defi", tone: "purple", markets: "312", volume: "$12.18M", change: "13.2%" },
    { id: "ai", label: "AI", icon: "ai", tone: "verify", markets: "184", volume: "$6.72M", change: "21.5%" },
    { id: "macro", label: "Macro", icon: "macro", tone: "orange", markets: "96", volume: "$3.21M", change: "8.7%" },
    { id: "nft-gaming", label: "NFT & Gaming", icon: "gaming", tone: "purple", markets: "64", volume: "$1.76M", change: "6.4%" },
    { id: "memecoins", label: "Memecoins", icon: "memecoins", tone: "orange", markets: "24", volume: "$859K", change: "11.2%" },
  ],
};

export const ACTIVITY_HEATMAP = {
  title: "Activity Heatmap",
  subtitle: "Market activity around the world (24h)",
  viewAllLabel: "View full map",
  viewAllHref: ROUTES.GLOBAL_SENTIMENT,
  legend: { label: "Activity", low: "Low", high: "High" },
  /** Glowing activity flares on the map: position by longitude / latitude, intensity 0–1. */
  hotspots: [
    { id: "us-west", lon: -121, lat: 38, intensity: 1, tone: "orange" },
    { id: "us-east", lon: -78, lat: 40, intensity: 0.75, tone: "blue" },
    { id: "central-america", lon: -90, lat: 15, intensity: 0.45, tone: "blue" },
    { id: "south-america", lon: -55, lat: -15, intensity: 0.65, tone: "blue" },
    { id: "europe", lon: 6, lat: 50, intensity: 0.95, tone: "orange" },
    { id: "africa", lon: 18, lat: 2, intensity: 0.5, tone: "blue" },
    { id: "middle-east", lon: 46, lat: 28, intensity: 0.65, tone: "blue" },
    { id: "south-asia", lon: 78, lat: 22, intensity: 0.7, tone: "orange" },
    { id: "east-asia", lon: 119, lat: 33, intensity: 1, tone: "orange" },
    { id: "japan", lon: 138, lat: 36, intensity: 0.6, tone: "orange" },
    { id: "south-east-asia", lon: 105, lat: 6, intensity: 0.6, tone: "orange" },
    { id: "australia", lon: 148, lat: -30, intensity: 0.5, tone: "blue" },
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
    { id: "polymarket", label: "Polymarket", icon: "polymarket", markets: "482", volume: "$18.24M", share: "37.8%", highlight: false },
    { id: "edgemarket", label: "EdgeMarket", icon: "edgemarket", markets: "312", volume: "$12.16M", share: "25.2%", highlight: true },
    { id: "gnosis", label: "Gnosis", icon: "gnosis", markets: "184", volume: "$6.73M", share: "13.9%", highlight: false },
    { id: "augur", label: "Augur", icon: "augur", markets: "96", volume: "$3.21M", share: "6.6%", highlight: false },
    { id: "other", label: "Other", icon: "other-platforms", markets: "174", volume: "$8.78M", share: "16.5%", highlight: false },
  ],
};

export const HOT_RIGHT_NOW = {
  title: "Hot Right Now",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  rows: [
    { id: "sec-crypto", question: "SEC vs Crypto: what's next?", category: "Regulation", activity: "2.4K", delta: "34%", tone: "orange" },
    { id: "ton-tvl", question: "TON ecosystem TVL > $1B in 2024?", category: "Crypto", activity: "1.8K", delta: "28%", tone: "orange" },
    { id: "starship", question: "Will SpaceX launch Starship 5 before June 2024?", category: "Technology", activity: "1.6K", delta: "25%", tone: "orange" },
    { id: "apple-ai", question: "Will Apple integrate AI features in iOS 18?", category: "Technology", activity: "1.3K", delta: "21%", tone: "orange" },
    { id: "base-tvl", question: "Base network TVL > $5B in 2024?", category: "DeFi", activity: "1.2K", delta: "19%", tone: "blue" },
  ],
};

export const FASTEST_GROWING = {
  title: "Fastest Growing Markets",
  subtitle: "By activity growth (24h)",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  columns: { activity: "Activity", participants: "Participants" },
  rows: [
    { id: "meme-scams", question: "Meme Coin Scams", category: "Other", growth: "457%", participants: "890" },
    { id: "modular", question: "Modular blockchain adoption by institutions in 2024?", category: "", growth: "312%", participants: "720" },
    { id: "runes", question: "Bitcoin Runes volume > $1B in May?", category: "", growth: "298%", participants: "610" },
    { id: "eigenlayer", question: "EigenLayer TVL > $15B in 2024?", category: "", growth: "276%", participants: "540" },
    { id: "zk-proofs", question: "ZK proofs in production at scale by 2024?", category: "", growth: "265%", participants: "480" },
  ],
};

export const TRENDING_INTELLIGENCE = {
  title: "Trending Intelligence",
  description: "Discover what the community is watching, predicting and debating in real-time.",
  features: [
    { id: "realtime", label: "Real-time market activity" },
    { id: "trends", label: "Community-driven trends" },
    { id: "multichain", label: "Multi-chain coverage" },
    { id: "global", label: "Global participation" },
  ],
  ctaLabel: "Explore Prediction Intelligence",
  href: ROUTES.PREDICTION_INTELLIGENCE,
};
