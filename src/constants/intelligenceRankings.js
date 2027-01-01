import {
  LuAtom,
  LuCircleDot,
  LuCpu,
  LuEye,
  LuFileSearch,
  LuInfinity,
  LuLayers,
  LuLink,
  LuMountain,
  LuOrbit,
  LuShieldCheck,
  LuSparkle,
  LuTriangle,
  LuZap,
} from "react-icons/lu";
import { ROUTES } from "./routes";

export const RANKINGS_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Intelligence Rankings" },
  ],
  eyebrow: "INTELLIGENCE RANKINGS",
  title: "Intelligence Rankings",
  subtitle:
    "Compare forecasting accuracy, validation quality and community contributions across EdgeMarket, GatePredict and Web3.",
  image: {
    src: "/images/intelligence-rankings-hero-v2.jpg",
    width: 1200,
    height: 800,
  },
  features: [
    { label: "Forecasting", icon: "target", color: "#a855f7" },
    { label: "Validation", icon: "checkSquare", color: "#10b981" },
    { label: "Community", icon: "users", color: "#c084fc" },
    { label: "Cross-Platform", icon: "layers", color: "#38bdf8" },
    { label: "On-Chain Verified", icon: "link", color: "#818cf8" },
  ],
};

export const RANKINGS_STATS = [
  {
    id: "ranked-contributors",
    label: "Ranked Contributors",
    value: "1,284",
    change: "+12.5% (30d)",
    trend: "up",
    icon: "users",
    tone: "blue",
    color: "#38bdf8",
  },
  {
    id: "resolved-predictions",
    label: "Resolved Predictions",
    value: "4,860",
    change: "+18.6% (30d)",
    trend: "up",
    icon: "checkSquare",
    tone: "verify",
    color: "#10b981",
  },
  {
    id: "median-accuracy",
    label: "Median Accuracy",
    value: "64%",
    change: "+4.2 pp (30d)",
    trend: "up",
    icon: "target",
    tone: "purple",
    color: "#a855f7",
  },
  {
    id: "median-brier",
    label: "Median Brier Score",
    value: "0.21",
    change: "-8.7% (30d)",
    trend: "down",
    deltaTone: "verify",
    icon: "layers",
    tone: "gold",
    color: "#f59e0b",
  },
  {
    id: "top-accuracy",
    label: "Top Accuracy (30d)",
    value: "89%",
    note: "(Top 10 Avg)",
    icon: "trophy",
    tone: "cyan",
    color: "#22d3ee",
  },
];

export const RANKING_TABS = [
  { id: "forecasters", label: "Forecasters", icon: "target" },
  { id: "validators", label: "Validators", icon: "checkSquare" },
  { id: "community", label: "Community Contributors", icon: "users" },
];

export const RANKING_CATEGORIES = [
  { value: "all", label: "All Categories" },
  { value: "Markets", label: "Markets" },
  { value: "Crypto", label: "Crypto" },
  { value: "AI & Data", label: "AI & Data" },
  { value: "Macro", label: "Macro" },
  { value: "DeFi", label: "DeFi" },
  { value: "Gaming", label: "Gaming" },
  { value: "Infrastructure", label: "Infrastructure" },
];

export const RANKING_PLATFORMS = [
  { value: "all", label: "All Platforms" },
  { value: "EdgeMarket", label: "EdgeMarket" },
  { value: "GatePredict", label: "GatePredict" },
  { value: "Polymarket", label: "Polymarket" },
  { value: "Gnosis", label: "Gnosis" },
];

export const RANKING_PERIODS = [
  { value: "7d", label: "Last 7 Days", volumeFactor: 0.25 },
  { value: "30d", label: "Last 30 Days", volumeFactor: 1 },
  { value: "90d", label: "Last 90 Days", volumeFactor: 2.8 },
  { value: "12m", label: "Last 12 Months", volumeFactor: 10.4 },
  { value: "all", label: "All Time", volumeFactor: 16.2 },
];

export const DEFAULT_RANKING_PERIOD = "30d";

export const CATEGORY_BADGE_TONES = {
  Markets: "blue",
  Crypto: "purple",
  "AI & Data": "verify",
  Macro: "orange",
  DeFi: "indigo",
  Gaming: "gold",
  Infrastructure: "cyan",
  Mixed: "muted",
};

/** Organisations that appear on the leaderboards. */
export const RANKING_ENTITIES = {
  "atlas-research": { name: "AtlasResearch", icon: LuTriangle, tone: "blue" },
  "signal-works": { name: "SignalWorks", icon: LuOrbit, tone: "purple" },
  meridian: { name: "Meridian", icon: LuCircleDot, tone: "verify" },
  northstar: { name: "Northstar", icon: LuSparkle, tone: "indigo" },
  "verity-labs": { name: "Verity Labs", icon: LuLayers, tone: "blue" },
  "open-forecast": { name: "OpenForecast", icon: LuInfinity, tone: "cyan" },
  "quant-edge": { name: "QuantEdge", icon: LuAtom, tone: "purple" },
  cognisight: { name: "Cognisight", icon: LuEye, tone: "blue" },
  "horizon-ai": { name: "HorizonAI", icon: LuCpu, tone: "purple" },
  "nova-metrics": { name: "NovaMetrics", icon: LuZap, tone: "indigo" },
  "clear-proof": { name: "ClearProof", icon: LuShieldCheck, tone: "cyan" },
  "atlas-review": { name: "AtlasReview", icon: LuMountain, tone: "blue" },
  "evidence-works": { name: "EvidenceWorks", icon: LuFileSearch, tone: "orange" },
  "link-oracle": { name: "LinkOracle", icon: LuLink, tone: "verify" },
};

export const RANKING_BOARDS = {
  forecasters: {
    caption: "Forecaster rankings",
    entityHeader: "Contributor",
    searchPlaceholder: "Search contributors, wallets or IDs...",
    emptyLabel: "No forecasters match your filters.",
    totalCount: 1284,
    totalPages: 129,
    columns: [
      { key: "category", header: "Category Focus", format: "category" },
      { key: "resolved", header: "Resolved", format: "count", min: 20 },
      { key: "accuracy", header: "Accuracy", format: "percent" },
      { key: "brier", header: "Brier Score", format: "decimal", info: "Lower is better (0.00 = perfect)" },
      { key: "winRate", header: "Win Rate", format: "plainPercent" },
      { key: "trendSeries", header: "Trend (30d)", format: "sparkline" },
    ],
    rows: [
      { id: "fc-1", entity: "atlas-research", rank: 1, category: "Markets", platform: "EdgeMarket", resolved: 184, accuracy: 81, brier: 0.12, winRate: 78, rankChange: 2, trendTone: "verify", trendSeries: [58, 62, 60, 66, 68, 72, 74, 79, 81] },
      { id: "fc-2", entity: "signal-works", rank: 2, category: "Crypto", platform: "GatePredict", resolved: 162, accuracy: 79, brier: 0.14, winRate: 76, rankChange: 0, trendTone: "verify", trendSeries: [54, 58, 61, 63, 66, 70, 72, 76, 79] },
      { id: "fc-3", entity: "meridian", rank: 3, category: "AI & Data", platform: "EdgeMarket", resolved: 147, accuracy: 77, brier: 0.15, winRate: 74, rankChange: 1, trendTone: "verify", trendSeries: [52, 55, 59, 62, 64, 67, 71, 74, 77] },
      { id: "fc-4", entity: "northstar", rank: 4, category: "Macro", platform: "Polymarket", resolved: 131, accuracy: 75, brier: 0.17, winRate: 72, rankChange: -1, trendTone: "danger", trendSeries: [78, 76, 77, 74, 76, 73, 75, 72, 71] },
      { id: "fc-5", entity: "verity-labs", rank: 5, category: "DeFi", platform: "EdgeMarket", resolved: 118, accuracy: 73, brier: 0.18, winRate: 70, rankChange: 3, trendTone: "verify", trendSeries: [50, 54, 56, 60, 63, 65, 68, 71, 73] },
      { id: "fc-6", entity: "open-forecast", rank: 6, category: "Crypto", platform: "GatePredict", resolved: 106, accuracy: 71, brier: 0.19, winRate: 69, rankChange: 0, trendTone: "verify", trendSeries: [48, 52, 55, 58, 61, 63, 66, 68, 71] },
      { id: "fc-7", entity: "quant-edge", rank: 7, category: "AI & Data", platform: "Gnosis", resolved: 98, accuracy: 70, brier: 0.20, winRate: 67, rankChange: 2, trendTone: "verify", trendSeries: [49, 51, 55, 57, 60, 63, 65, 68, 70] },
      { id: "fc-8", entity: "cognisight", rank: 8, category: "Gaming", platform: "Polymarket", resolved: 96, accuracy: 69, brier: 0.20, winRate: 66, rankChange: -2, trendTone: "danger", trendSeries: [74, 72, 73, 71, 69, 70, 68, 67, 66] },
      { id: "fc-9", entity: "horizon-ai", rank: 9, category: "Infrastructure", platform: "EdgeMarket", resolved: 91, accuracy: 68, brier: 0.21, winRate: 65, rankChange: 1, trendTone: "verify", trendSeries: [46, 50, 53, 55, 58, 61, 64, 66, 68] },
      { id: "fc-10", entity: "nova-metrics", rank: 10, category: "Mixed", platform: "GatePredict", resolved: 88, accuracy: 67, brier: 0.22, winRate: 64, rankChange: -1, trendTone: "danger", trendSeries: [71, 70, 69, 68, 69, 67, 66, 65, 64] },
    ],
  },
  validators: {
    caption: "Validator rankings",
    entityHeader: "Validator",
    searchPlaceholder: "Search validators, wallets or IDs...",
    emptyLabel: "No validators match your filters.",
    totalCount: 412,
    totalPages: 42,
    columns: [
      { key: "category", header: "Category Focus", format: "category" },
      { key: "reviews", header: "Reviews", format: "count", min: 20 },
      { key: "evidenceQuality", header: "Evidence Quality", format: "percent" },
      { key: "consistency", header: "Consistency", format: "plainPercent" },
      { key: "trendSeries", header: "Trend (30d)", format: "sparkline" },
    ],
    rows: [
      { id: "vl-1", entity: "verity-labs", rank: 1, category: "Crypto", platform: "EdgeMarket", reviews: 96, evidenceQuality: 98, consistency: 97, rankChange: 2, trendTone: "verify", trendSeries: [82, 85, 87, 89, 91, 93, 95, 96, 98] },
      { id: "vl-2", entity: "clear-proof", rank: 2, category: "Macro", platform: "EdgeMarket", reviews: 84, evidenceQuality: 96, consistency: 96, rankChange: 0, trendTone: "verify", trendSeries: [80, 83, 86, 88, 90, 92, 94, 95, 96] },
      { id: "vl-3", entity: "atlas-review", rank: 3, category: "AI & Data", platform: "GatePredict", reviews: 77, evidenceQuality: 95, consistency: 94, rankChange: 1, trendTone: "verify", trendSeries: [79, 82, 84, 86, 89, 91, 92, 94, 95] },
      { id: "vl-4", entity: "meridian", rank: 4, category: "DeFi", platform: "EdgeMarket", reviews: 68, evidenceQuality: 92, consistency: 96, rankChange: -1, trendTone: "danger", trendSeries: [95, 94, 93, 94, 92, 93, 92, 91, 92] },
      { id: "vl-5", entity: "evidence-works", rank: 5, category: "Markets", platform: "Gnosis", reviews: 63, evidenceQuality: 90, consistency: 93, rankChange: 2, trendTone: "verify", trendSeries: [75, 77, 80, 82, 85, 87, 88, 89, 90] },
      { id: "vl-6", entity: "link-oracle", rank: 6, category: "Infrastructure", platform: "EdgeMarket", reviews: 56, evidenceQuality: 89, consistency: 92, rankChange: 0, trendTone: "verify", trendSeries: [74, 76, 78, 81, 83, 85, 87, 88, 89] },
    ],
  },
  community: {
    caption: "Community contributor rankings",
    entityHeader: "Contributor",
    searchPlaceholder: "Search contributors, wallets or IDs...",
    emptyLabel: "No contributors match your filters.",
    totalCount: 864,
    totalPages: 87,
    columns: [
      { key: "category", header: "Category Focus", format: "category" },
      { key: "approved", header: "Approved", format: "count" },
      { key: "approvalRate", header: "Approval Rate", format: "percent" },
      { key: "topType", header: "Contribution", format: "text" },
      { key: "trendSeries", header: "Trend (30d)", format: "sparkline" },
    ],
    rows: [
      { id: "cc-1", entity: "signal-works", rank: 1, category: "Crypto", platform: "EdgeMarket", approved: 84, approvalRate: 96, topType: "Social signals", rankChange: 2, trendTone: "verify", trendSeries: [78, 81, 84, 86, 89, 91, 93, 95, 96] },
      { id: "cc-2", entity: "meridian", rank: 2, category: "DeFi", platform: "GatePredict", approved: 72, approvalRate: 94, topType: "Reviews", rankChange: 0, trendTone: "verify", trendSeries: [76, 79, 82, 85, 87, 89, 91, 93, 94] },
      { id: "cc-3", entity: "northstar", rank: 3, category: "Markets", platform: "EdgeMarket", approved: 65, approvalRate: 93, topType: "Market creation", rankChange: 1, trendTone: "verify", trendSeries: [74, 77, 80, 83, 85, 88, 90, 92, 93] },
      { id: "cc-4", entity: "open-forecast", rank: 4, category: "Macro", platform: "Polymarket", approved: 58, approvalRate: 91, topType: "Predictions", rankChange: -1, trendTone: "danger", trendSeries: [94, 93, 92, 93, 92, 91, 91, 90, 91] },
      { id: "cc-5", entity: "verity-labs", rank: 5, category: "AI & Data", platform: "EdgeMarket", approved: 52, approvalRate: 90, topType: "Reviews", rankChange: 2, trendTone: "verify", trendSeries: [72, 75, 78, 81, 83, 85, 87, 89, 90] },
      { id: "cc-6", entity: "atlas-research", rank: 6, category: "Crypto", platform: "GatePredict", approved: 46, approvalRate: 88, topType: "Predictions", rankChange: 0, trendTone: "verify", trendSeries: [70, 73, 76, 78, 81, 83, 85, 87, 88] },
    ],
  },
};

export const ACCURACY_TREND = {
  title: "Accuracy Trend (All Contributors)",
  infoLabel: "Median forecasting accuracy over time",
  defaultRange: "30D",
  ranges: ["30D", "90D", "1Y"],
  yTicks: [70, 65, 60, 55, 50],
  min: 50,
  max: 70,
  data: {
    "30D": {
      labels: ["May 8", "May 11", "May 14", "May 17", "May 20", "May 23", "May 26", "May 29", "Jun 1", "Jun 4", "Jun 7"],
      values: [56.5, 58.2, 57.6, 59.8, 60.4, 62.1, 61.5, 63.2, 64.0, 65.1, 64.0],
      headline: "64%",
      delta: "+4.2 pp",
    },
    "90D": {
      labels: ["Mar 10", "Mar 24", "Apr 7", "Apr 21", "May 5", "May 19", "Jun 7"],
      values: [54.2, 55.8, 57.1, 58.9, 60.3, 62.6, 64.8],
      headline: "65%",
      delta: "+6.4 pp",
    },
    "1Y": {
      labels: ["Jul", "Sep", "Nov", "Jan", "Mar", "May", "Jun"],
      values: [52.0, 54.4, 56.8, 58.2, 60.9, 63.1, 65.4],
      headline: "65%",
      delta: "+13.4 pp",
    },
  },
};

export const TOP_BY_CATEGORY = {
  title: "Top by Category (Accuracy)",
  infoLabel: "Highest forecasting accuracy by market category",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  rows: [
    { id: "crypto", label: "Crypto", icon: "orbit", color: "#a855f7", accuracy: 81 },
    { id: "defi", label: "DeFi", icon: "layers", color: "#818cf8", accuracy: 78 },
    { id: "ai-data", label: "AI & Data", icon: "circleDot", color: "#10b981", accuracy: 77 },
    { id: "markets", label: "Markets", icon: "triangle", color: "#38bdf8", accuracy: 75 },
    { id: "gaming", label: "Gaming", icon: "eye", color: "#c084fc", accuracy: 73 },
  ],
};

export const RANKING_INSIGHTS = {
  title: "Ranking Insights",
  points: [
    "Overall accuracy up +4.2 percentage points (30d)",
    "Markets and Crypto show the highest forecast quality",
    "Top 10 contributors average 89% accuracy",
    "Community validation improves result reliability",
  ],
};

export const HOW_RANKINGS_WORK = {
  title: "How Rankings Work",
  infoLabel: "Scoring methodology",
  points: [
    { label: "Accuracy", text: "% of correct resolved predictions" },
    { label: "Brier Score", text: "Measures prediction quality (lower is better)" },
    { label: "Minimum Activity", text: "At least 20 resolved predictions" },
    { label: "Combined Score", text: "Weighted by accuracy, Brier score and activity" },
  ],
};

export const RANKINGS_CTA = {
  title: "Explore Historical Performance",
  description:
    "Track contributor performance, accuracy trends and ranking history across all time periods.",
  ctaLabel: "Historical Intelligence",
  href: ROUTES.HISTORICAL_INTELLIGENCE,
};

export const COMMUNITY_CONTRIBUTION_ACTIVITY = {
  title: "Contribution Activity (30D)",
  infoLabel: "Community contributions submitted and approved over time",
  defaultRange: "30D",
  ranges: ["30D", "90D", "1Y"],
  yTicks: [70, 60, 50, 40, 30, 20],
  min: 20,
  max: 70,
  data: {
    "30D": {
      labels: ["May 8", "May 12", "May 16", "May 20", "May 24", "May 28", "Jun 1", "Jun 7"],
      values: [30, 39, 41, 47, 46, 51, 55, 61],
      headline: "52,780",
      delta: "+21.4%",
    },
    "90D": {
      labels: ["Mar 10", "Mar 24", "Apr 7", "Apr 21", "May 5", "May 19", "Jun 7"],
      values: [24, 29, 34, 41, 46, 54, 62],
      headline: "148,420",
      delta: "+28.6%",
    },
    "1Y": {
      labels: ["Jul", "Sep", "Nov", "Jan", "Mar", "May", "Jun"],
      values: [21, 27, 33, 39, 47, 56, 64],
      headline: "542,900",
      delta: "+44.2%",
    },
  },
};

export const CONTRIBUTIONS_BY_CATEGORY = {
  title: "Contributions by Category",
  infoLabel: "Share of community contributions by category",
  rows: [
    { id: "markets", label: "Markets", icon: "triangle", color: "#38bdf8", share: 22 },
    { id: "crypto", label: "Crypto", icon: "orbit", color: "#a855f7", share: 20 },
    { id: "ai-data", label: "AI & Data", icon: "circleDot", color: "#10b981", share: 16 },
    { id: "defi", label: "DeFi", icon: "layers", color: "#818cf8", share: 12 },
    { id: "gaming", label: "Gaming", icon: "eye", color: "#c084fc", share: 11 },
    { id: "other", label: "Other", icon: "sparkle", color: "#94a3b8", share: 19 },
  ],
};

export const CONTRIBUTION_TYPES = {
  title: "Contribution Types",
  infoLabel: "Breakdown of approved community contributions",
  total: "52,780",
  subtitle: "Total",
  items: [
    { label: "Market Insights", value: 38, color: "#10e56f" },
    { label: "Research & Analysis", value: 24, color: "#2563eb" },
    { label: "Data & Signals", value: 18, color: "#f59e0b" },
    { label: "Community Curation", value: 12, color: "#a855f7" },
    { label: "Other", value: 8, color: "#ec4899" },
  ],
};

export const COMMUNITY_INSIGHTS = {
  title: "Community Insights",
  points: [
    "Community contributions up +21.4% (30d)",
    "Average contribution score at 78.6 (↑ +4.8 pts)",
    "Markets and Crypto are the most active categories",
    "Higher-quality contributions driving stronger reputation",
  ],
};

export const HOW_COMMUNITY_RANKINGS_WORK = {
  title: "How Community Rankings Work",
  infoLabel: "Community scoring methodology",
  points: [
    { label: "Contribution Score", text: "Quality, originality and impact of contributions" },
    { label: "Reputation Score", text: "Long-term reliability and community trust (0–1)" },
    { label: "Engagement", text: "Community interactions (likes, comments, shares)" },
    { label: "Ranking", text: "Weighted by contribution score, reputation and engagement" },
  ],
};

export const COMMUNITY_CTA = {
  title: "Explore Community Performance",
  description:
    "Track contributor history, contribution quality and reputation growth over time.",
  ctaLabel: "Historical Intelligence",
  href: ROUTES.HISTORICAL_INTELLIGENCE,
};
