// Static sample data for the Global Sentiment page. Replace with API data when ready.

export const GLOBAL_SENTIMENT_HEADER = {
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Global Sentiment" }],
  eyebrow: "Global Sentiment",
  title: "Global Sentiment",
  subtitle:
    "Real-time, cross-regional sentiment across Web2 and Web3 communities, showing how people are thinking, what they support and what they oppose.",
  features: [
    { label: "Cross-Regional", icon: "pulse", color: "#22e58b" },
    { label: "Web2 + Web3", icon: "layers", color: "#a78bfa" },
    { label: "Multi-Source", icon: "share", color: "#38bdf8" },
    { label: "AI Analyzed", icon: "cpu", color: "#d946ef" },
    { label: "Real-Time", icon: "clock", color: "#22d3ee" },
  ],
};

export const SENTIMENT_STATS = [
  { label: "Positive", value: "62%", change: "+5.8% (24h)", up: true, icon: "thumbUp", color: "#22e55e" },
  { label: "Neutral", value: "25%", change: "+1.3% (24h)", up: true, icon: "chat", color: "#94b8e0" },
  { label: "Negative", value: "13%", change: "-2.1% (24h)", up: false, icon: "thumbDown", color: "#ff3b4e" },
  { label: "Signals Sampled", value: "24.8K", change: "+18.6% (24h)", up: true, icon: "layers", color: "#b45cff" },
  { label: "Regions Covered", value: "5", icon: "globe", color: "#1fb6ff" },
];

export const SENTIMENT_FILTERS = [
  {
    key: "regions",
    trigger: "All Regions",
    icon: "globe",
    title: "Regions",
    hint: "Select regions to view",
    options: ["All Regions", "North America", "Europe", "Asia", "South America", "Africa", "Oceania / APAC", "Middle East"].map(
      (label) => ({ label })
    ),
  },
  {
    key: "sectors",
    trigger: "All Sectors",
    icon: "layers",
    title: "Sectors",
    hint: "Select sectors to view",
    options: [
      { label: "All Sectors" },
      { label: "Infrastructure", icon: "layers" },
      { label: "DeFi", icon: "bars" },
      { label: "AI & Data", icon: "cpu" },
      { label: "Gaming", icon: "game" },
      { label: "Memecoins", icon: "smile" },
      { label: "Markets & Macro", icon: "chart" },
      { label: "Regulation", icon: "scale" },
      { label: "Other", icon: "more" },
    ],
  },
  {
    key: "sources",
    trigger: "All Sources",
    icon: "radio",
    title: "Data Source",
    hint: "Select data sources",
    options: [
      { label: "All Sources" },
      { label: "EdgeMarket Web2", icon: "monitor", color: "#38bdf8" },
      { label: "EdgeMarket Web3", icon: "box", color: "#22e58b" },
      { label: "GatePredict", icon: "pie", color: "#d946ef" },
      { label: "External Platforms", icon: "globe" },
      { label: "X (Twitter)", icon: "x" },
      { label: "Telegram", icon: "send" },
      { label: "Other Social (Web2)", icon: "users" },
    ],
  },
];

export const TIME_RANGES = ["Last 24 Hours", "Last 7 Days", "Last 30 Days", "Last 90 Days", "Last 1 Year", "Custom Range"];
export const DEFAULT_TIME_RANGE = "Last 7 Days";
export const DEFAULT_DATES = { from: "2026-12-09", to: "2026-12-16" };

export const REGION_SENTIMENT = [
  // x / y are percentages of the map box (label position and marker position)
  { name: "North America", value: "64% Positive", change: "+6.2%", color: "#22d3ee", label: { x: 0, y: 4 }, dot: { x: 22, y: 30 } },
  { name: "Europe", value: "59% Positive", change: "+4.1%", color: "#c084fc", label: { x: 56, y: 0 }, dot: { x: 53, y: 25 } },
  { name: "Asia", value: "61% Positive", change: "+7.9%", color: "#e879f9", label: { x: 79, y: 36 }, dot: { x: 75, y: 37 } },
  { name: "South America", value: "58% Positive", change: "+5.4%", color: "#2dd4bf", label: { x: 5, y: 66 }, dot: { x: 33, y: 68 } },
  { name: "Africa", value: "56% Positive", change: "+4.8%", color: "#60a5fa", label: { x: 61, y: 71 }, dot: { x: 55, y: 54 } },
];

export const SENTIMENT_COLORS = { positive: "#22e55e", neutral: "#a9bfd9", negative: "#ff3b3b" };

export const SENTIMENT_MIX = {
  change: "+5.8% (24h)",
  segments: [
    { key: "positive", label: "Positive", value: 62 },
    { key: "neutral", label: "Neutral", value: 25 },
    { key: "negative", label: "Negative", value: 13 },
  ],
};

export const SENTIMENT_TIMELINE = {
  ranges: ["7D", "30D", "90D", "1Y"],
  labels: ["May 8", "May 9", "May 10", "May 11", "May 12", "May 13", "May 14"],
  max: 80,
  series: {
    positive: [66, 70, 67, 68, 72, 69, 66, 68, 71, 68, 70, 73, 69, 67, 70, 68, 72, 70, 67, 69],
    neutral: [40, 43, 41, 44, 42, 39, 41, 45, 42, 40, 43, 41, 44, 42, 40, 43, 45, 41, 40, 42],
    negative: [18, 20, 17, 19, 21, 18, 16, 19, 18, 20, 17, 18, 21, 19, 17, 20, 18, 16, 19, 18],
  },
};

export const SECTOR_SENTIMENT = [
  { sector: "Infrastructure", icon: "layers", positive: 68, neutral: 22, negative: 10, trend: 4.5 },
  { sector: "DeFi", icon: "box", positive: 60, neutral: 25, negative: 15, trend: 3.9 },
  { sector: "AI & Data", icon: "pie", positive: 72, neutral: 19, negative: 9, trend: 6.8 },
  { sector: "Gaming", icon: "game", positive: 48, neutral: 31, negative: 21, trend: -1.4 },
  { sector: "Memecoins", icon: "bitcoin", positive: 46, neutral: 28, negative: 26, trend: 2.7 },
];

export const CROSS_PLATFORM = [
  { label: "EdgeMarket Web2", icon: "monitor", color: "#38bdf8", value: 64 },
  { label: "EdgeMarket Web3", icon: "box", color: "#22e58b", value: 61 },
  { label: "GatePredict", icon: "pie", color: "#d946ef", value: 63 },
  { label: "External Platforms", icon: "globe", color: "#22d3ee", value: 58 },
];

export const SENTIMENT_DRIVERS = [
  { label: "Bitcoin ETF Approval", icon: "bitcoin", color: "#f7931a", score: "+78%", volume: "24.6K" },
  { label: "AI Regulation", icon: "cpu", color: "#e2e8f0", score: "+72%", volume: "18.9K" },
  { label: "Ethereum Staking", icon: "eth", color: "#e2e8f0", score: "+65%", volume: "16.2K" },
  { label: "Layer 2 Adoption", icon: "layers", color: "#e2e8f0", score: "+62%", volume: "11.8K" },
  { label: "Tokenisation (RWA)", icon: "layers", color: "#b45cff", score: "+59%", volume: "9.4K" },
];

export const SHIFTING_NOW = [
  {
    title: "Infrastructure Leads Support",
    icon: "trend",
    color: "#22e55e",
    text: "Highest positive sentiment at 68%, up +5.8% in the last 7 days, indicating stronger community support.",
  },
  {
    title: "AI & Data Draws Interest",
    icon: "cpu",
    color: "#c04bff",
    text: "Positive sentiment at 72%, with a +6.8% increase, reflecting growing community interest.",
  },
  {
    title: "Gaming Sentiment is Mixed",
    icon: "game",
    color: "#ff3b4e",
    text: "Positive at 48% and negative at 21%, showing a more divided view compared with other sectors.",
  },
];

export const SENTIMENT_CTA = {
  title: "Global Sentiment Intelligence",
  text: "AI-powered analysis of what the world is thinking across markets, sectors and communities — in real time.",
  button: "Explore Sentiment Data",
  href: "#",
};
