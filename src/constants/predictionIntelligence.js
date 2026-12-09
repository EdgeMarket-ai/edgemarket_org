import { ROUTES } from "./routes";
import { SiBitcoin, SiEthereum, SiSolana } from "react-icons/si";
import {
  LuChartNoAxesCombined,
  LuCircleGauge,
  LuCpu,
  LuDatabase,
  LuDroplet,
  LuGamepad2,
  LuGlobe,
  LuLandmark,
  LuRocket,
  LuSigma,
  LuTarget,
  LuUsersRound,
  LuZap,
} from "react-icons/lu";

export const PREDICTION_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Prediction Intelligence" },
  ],
  title: "Prediction Intelligence",
  tagline: "What people think will happen",
  description:
    "Explore community predictions across Web3. See probabilities, conviction levels, trading activity and historical performance.",
  image: "/images/prediction-globe.png",
};

export const PREDICTION_STAT_ICON_MAP = {
  "active-markets": LuZap,
  "total-predictions": LuUsersRound,
  "average-yes": LuChartNoAxesCombined,
  "high-conviction": LuTarget,
  "total-volume": LuDatabase,
};

export const PREDICTION_STATS = [
  { id: "active-markets", label: "Active Prediction Markets", value: "1,248", delta: "12.5%", trend: "up", tone: "blue" },
  { id: "total-predictions", label: "Total Predictions", value: "284,751", delta: "15.3%", trend: "up", tone: "purple" },
  { id: "average-yes", label: "Average Yes Probability", value: "61.2%", delta: "3.7%", trend: "up", tone: "verify" },
  { id: "high-conviction", label: "High Conviction Markets", value: "354", delta: "8.6%", trend: "up", tone: "orange" },
  { id: "total-volume", label: "Total Volume (24h)", value: "$6.32M", delta: "14.8%", trend: "up", tone: "cyan" },
];

export const PREDICTION_STAT_CAPTION = "vs yesterday";

/** In-page section tabs; each one scrolls to its section. */
export const PREDICTION_TABS = [
  { id: "markets", label: "Markets", href: "#markets" },
  { id: "probabilities", label: "Probabilities", href: "#probability-distribution" },
  { id: "conviction", label: "Conviction", href: "#conviction-levels" },
  { id: "activity", label: "Activity", href: "#top-movers" },
  { id: "performance", label: "Performance", href: "#yes-probability-trend" },
];

export const PREDICTION_FILTERS_LABEL = "Filters";

/** Avatar for a market or topic: icon + tone. */
export const MARKET_ICON_MAP = {
  bitcoin: { icon: SiBitcoin, tone: "orange" },
  ethereum: { icon: SiEthereum, tone: "indigo" },
  solana: { icon: SiSolana, tone: "purple" },
  macro: { icon: LuLandmark, tone: "blue" },
  ai: { icon: LuCpu, tone: "cyan" },
  rocket: { icon: LuRocket, tone: "blue" },
  defi: { icon: LuDroplet, tone: "cyan" },
  gaming: { icon: LuGamepad2, tone: "purple" },
  global: { icon: LuGlobe, tone: "blue" },
};

/** Conviction level → badge tone. */
export const CONVICTION_TONES = {
  high: "verify",
  medium: "orange",
  low: "blue",
};

export const CONVICTION_LABELS = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export const MARKET_FILTERS = {
  searchPlaceholder: "Search markets or topics...",
  categories: [
    { value: "all", label: "All Categories" },
    { value: "Crypto", label: "Crypto" },
    { value: "Macro", label: "Macro" },
    { value: "AI", label: "AI" },
    { value: "Technology", label: "Technology" },
    { value: "DeFi", label: "DeFi" },
    { value: "Gaming", label: "Gaming" },
  ],
  timeframes: [
    { value: "all", label: "All Timeframes" },
    { value: "30", label: "Ending in 30 days" },
    { value: "90", label: "Ending in 90 days" },
    { value: "365", label: "Ending in 1 year" },
  ],
  sorts: [
    { value: "volume", label: "Sort by: Volume (24h)" },
    { value: "yes", label: "Sort by: Yes Probability" },
    { value: "conviction", label: "Sort by: Conviction" },
    { value: "ending", label: "Sort by: Ending Soon" },
  ],
};

export const MARKETS_TABLE = {
  caption: "Prediction markets",
  columns: {
    market: "Market / Question",
    yes: "Yes Probability",
    no: "No Probability",
    conviction: "Conviction",
    volume: "24h Volume",
    change: "24h Change",
    endsIn: "Ends In",
  },
  emptyLabel: "No markets match your filters.",
  viewAllLabel: "View all markets",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  totalMarkets: 1248,
  pageSize: 5,
};

/** Sample first page of markets (replace with API data). */
export const PREDICTION_MARKETS = [
  {
    id: "btc-100k",
    question: "Bitcoin above $100K by Jun 30, 2024?",
    category: "Crypto",
    icon: "bitcoin",
    yes: 72,
    yesDelta: "4%",
    noDelta: "4%",
    conviction: "high",
    convictionScore: 85,
    volume: "$1.24M",
    volumeValue: 1240000,
    trendTone: "verify",
    sparkline: [40, 44, 42, 48, 46, 52, 50, 56, 53, 58, 62, 60, 66, 63, 70, 74, 69, 78],
    endsIn: "46d 12h",
    endsInDays: 46.5,
  },
  {
    id: "eth-etf",
    question: "Ethereum ETF approval in May 2024?",
    category: "Crypto",
    icon: "ethereum",
    yes: 65,
    yesDelta: "3%",
    noDelta: "3%",
    conviction: "high",
    convictionScore: 76,
    volume: "$854K",
    volumeValue: 854000,
    trendTone: "verify",
    sparkline: [38, 42, 40, 45, 43, 47, 52, 49, 55, 51, 57, 60, 58, 63, 61, 66, 70, 72],
    endsIn: "22d 5h",
    endsInDays: 22.2,
  },
  {
    id: "sol-200",
    question: "Solana breaks $200 in Q2 2024?",
    category: "Crypto",
    icon: "solana",
    yes: 61,
    yesDelta: "6%",
    noDelta: "6%",
    conviction: "medium",
    convictionScore: 68,
    volume: "$612K",
    volumeValue: 612000,
    trendTone: "verify",
    sparkline: [35, 37, 41, 39, 44, 42, 46, 45, 49, 52, 50, 55, 53, 57, 60, 58, 63, 66],
    endsIn: "28d 8h",
    endsInDays: 28.3,
  },
  {
    id: "us-rate-cut",
    question: "US rate cut before July 2024?",
    category: "Macro",
    icon: "macro",
    yes: 53,
    yesDelta: "2%",
    noDelta: "2%",
    conviction: "medium",
    convictionScore: 54,
    volume: "$486K",
    volumeValue: 486000,
    trendTone: "danger",
    sparkline: [42, 46, 44, 50, 47, 53, 49, 55, 52, 58, 54, 60, 57, 63, 59, 66, 61, 64],
    endsIn: "51d 3h",
    endsInDays: 51.1,
  },
  {
    id: "ai-cap",
    question: "AI tokens market cap > $50B in 2024?",
    category: "AI",
    icon: "ai",
    yes: 58,
    yesDelta: "8%",
    noDelta: "8%",
    conviction: "high",
    convictionScore: 72,
    volume: "$412K",
    volumeValue: 412000,
    trendTone: "verify",
    sparkline: [30, 34, 33, 38, 36, 41, 45, 43, 48, 46, 52, 55, 53, 58, 62, 60, 65, 68],
    endsIn: "198d 10h",
    endsInDays: 198.4,
  },
];

export const PROBABILITY_DISTRIBUTION = {
  title: "Probability Distribution",
  infoLabel: "Share of active markets by current Yes probability",
  legendTitle: "All Active Predictions",
  items: [
    { id: "0-25", label: "0 – 25%", value: 18.4, tone: "blue" },
    { id: "25-50", label: "25 – 50%", value: 21.7, tone: "purple" },
    { id: "50-75", label: "50 – 75%", value: 34.2, tone: "indigo" },
    { id: "75-100", label: "75 – 100%", value: 25.7, tone: "verify" },
  ],
};

export const YES_PROBABILITY_TREND = {
  title: "Average Yes Probability Over Time",
  infoLabel: "Mean Yes probability across all active markets",
  defaultRange: "7D",
  ranges: [
    { id: "7D", label: "7D" },
    { id: "30D", label: "30D" },
    { id: "90D", label: "90D" },
    { id: "1Y", label: "1Y" },
  ],
  yTicks: [0, 20, 40, 60, 80],
  data: {
    "7D": {
      xLabels: ["May 8", "May 9", "May 10", "May 11", "May 12", "May 13", "May 14"],
      values: [42, 46, 45, 49, 52, 50, 53, 55, 54, 57, 56, 59, 61, 60, 63, 64, 62, 63],
    },
    "30D": {
      xLabels: ["Apr 15", "Apr 20", "Apr 25", "Apr 30", "May 5", "May 10", "May 14"],
      values: [48, 47, 50, 49, 52, 51, 50, 53, 55, 54, 56, 55, 58, 57, 59, 60, 61, 61],
    },
    "90D": {
      xLabels: ["Feb 14", "Feb 28", "Mar 14", "Mar 28", "Apr 11", "Apr 25", "May 14"],
      values: [55, 53, 51, 52, 49, 50, 53, 52, 54, 56, 55, 57, 56, 58, 59, 58, 60, 61],
    },
    "1Y": {
      xLabels: ["Jun", "Aug", "Oct", "Dec", "Feb", "Apr", "May"],
      values: [44, 47, 46, 50, 52, 49, 53, 55, 51, 54, 57, 56, 58, 55, 59, 60, 58, 61],
    },
  },
  summary: {
    value: "61.2%",
    label: "Average Yes Probability",
    delta: "3.7%",
    caption: "vs 7 days ago",
  },
};

export const CONVICTION_LEVELS = {
  title: "Conviction Levels",
  infoLabel: "Markets grouped by community conviction score",
  items: [
    { id: "high", label: "High (75-100)", value: 36.4, tone: "verify" },
    { id: "medium", label: "Medium (50-74)", value: 42.1, tone: "orange" },
    { id: "low", label: "Low (0-49)", value: 21.5, tone: "muted" },
  ],
  headline: {
    value: "354",
    label: "High conviction markets",
    delta: "8.6%",
    caption: "vs yesterday",
  },
};

export const TOP_MOVERS = {
  title: "Top Movers (24h)",
  infoLabel: "Markets with the biggest 24h probability moves",
  tabs: [
    { id: "rising", label: "Rising" },
    { id: "falling", label: "Falling" },
    { id: "most-active", label: "Most Active" },
  ],
  columns: {
    market: "Market",
    yes: "Yes Probability",
    change: "Change (24h)",
    conviction: "Conviction",
    volume: "Volume (24h)",
  },
  viewAllLabel: "View all top movers",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  rows: {
    rising: [
      { id: "starship", question: "Will SpaceX launch Starship 5 before June 2024?", category: "Technology", icon: "rocket", yes: 28, change: "18%", trend: "up", conviction: "low", convictionScore: 42, volume: "$124K" },
      { id: "eth-restaking", question: "Will ETH restaking TVL exceed $20B in 2024?", category: "DeFi", icon: "defi", yes: 66, change: "15%", trend: "up", conviction: "medium", convictionScore: 63, volume: "$98K" },
      { id: "gta6", question: "Will GTA 6 release in 2025?", category: "Gaming", icon: "gaming", yes: 41, change: "12%", trend: "up", conviction: "low", convictionScore: 38, volume: "$76K" },
    ],
    falling: [
      { id: "us-rate-cut", question: "US rate cut before July 2024?", category: "Macro", icon: "macro", yes: 53, change: "9%", trend: "down", conviction: "medium", convictionScore: 54, volume: "$486K" },
      { id: "sol-flip", question: "Will Solana flip Ethereum in daily DEX volume?", category: "Crypto", icon: "solana", yes: 34, change: "7%", trend: "down", conviction: "low", convictionScore: 31, volume: "$142K" },
      { id: "global-recession", question: "Global recession declared in 2024?", category: "Macro", icon: "global", yes: 22, change: "5%", trend: "down", conviction: "medium", convictionScore: 57, volume: "$88K" },
    ],
    "most-active": [
      { id: "btc-100k", question: "Bitcoin above $100K by Jun 30, 2024?", category: "Crypto", icon: "bitcoin", yes: 72, change: "4%", trend: "up", conviction: "high", convictionScore: 85, volume: "$1.24M" },
      { id: "eth-etf", question: "Ethereum ETF approval in May 2024?", category: "Crypto", icon: "ethereum", yes: 65, change: "3%", trend: "up", conviction: "high", convictionScore: 76, volume: "$854K" },
      { id: "sol-200", question: "Solana breaks $200 in Q2 2024?", category: "Crypto", icon: "solana", yes: 61, change: "6%", trend: "up", conviction: "medium", convictionScore: 68, volume: "$612K" },
    ],
  },
};

export const ABOUT_PREDICTION_ICON_MAP = {
  community: LuUsersRound,
  scores: LuCircleGauge,
  trade: LuSigma,
  institutions: LuLandmark,
};

export const ABOUT_PREDICTION = {
  title: "About Prediction Intelligence",
  description:
    "Prediction Intelligence shows what the community believes will happen across crypto, Web3, AI, DeFi and global events.",
  features: [
    { id: "community", label: "Community-powered predictions from across Web3" },
    { id: "scores", label: "Probability and conviction scores updated in real-time" },
    { id: "trade", label: "Trade, analyze and track market expectations" },
    { id: "institutions", label: "Used by traders, investors and institutions worldwide" },
  ],
  linkLabel: "Learn more about predictions",
  linkHref: "#documentation",
};
