// Static sample data for the AI Insights page. Replace with API data when ready.

export const AI_HEADER = {
  breadcrumb: [{ label: "Home", href: "/" }, { label: "AI Insights" }],
  eyebrow: "AI Insights",
  title: "AI Insights",
  subtitle:
    "AI-powered market, social and on-chain intelligence, turning global data into actionable insights, forecasts and opportunities in real time.",
};

export const AI_STATS = [
  { label: "AI Signals (24h)", value: "1,482", change: "+24.6%", icon: "brain", color: "#22e58b" },
  { label: "Key Insights", value: "128", change: "+18.9%", icon: "target", color: "#38bdf8" },
  { label: "Forecasts", value: "42", change: "+12.8%", icon: "bars", color: "#c04bff" },
  { label: "Avg. Confidence", value: "78%", change: "+3.9 pp", icon: "target", color: "#ffc21a" },
  { label: "Data Sources", value: "12", note: "Web2 + Web3", icon: "layers", color: "#22d3ee" },
];

export const AI_SUMMARY = {
  title: "EdgeMarket AI Summary",
  text: "Market sentiment is turning positive, led by BTC and AI-related tokens. On-chain activity and social signals both show increasing momentum, with a 78% confidence in continued upside over the next 7 days.",
  button: "View Full AI Report",
  href: "#",
};

export const AI_TABS = [
  { label: "Market Insights", icon: "bars" },
  { label: "Social Insights", icon: "users" },
  { label: "On-Chain Insights", icon: "link" },
  { label: "Sector Insights", icon: "layers" },
  { label: "Forecasts", icon: "target" },
  { label: "AI Reports", icon: "file" },
];

export const MARKET_INSIGHT = {
  title: "Market Insight: Bitcoin (BTC)",
  badge: "Bullish",
  price: "$72,460",
  change: "+4.92% (24h)",
  ranges: ["24h", "7D", "30D", "90D", "1Y"],
  defaultRange: "7D",
  points: [12, 17, 24, 22, 29, 33, 31, 29, 34, 36, 41, 38, 36, 40, 45, 50, 47, 49, 54, 52, 57, 62, 58, 56, 63, 67, 72, 70, 71, 77, 75, 79, 82, 92],
  summary: "Momentum is strengthening with rising on-chain activity, positive sentiment and increasing spot demand.",
  facts: [
    { label: "Trend", value: "Bullish (78% confidence)" },
    { label: "Timeframe", value: "Next 7 days" },
    { label: "Key Drivers", value: "ETF flows, on-chain activity, positive social sentiment" },
  ],
};

export const AI_FORECASTS = [
  { symbol: "BTC", icon: "bitcoin", color: "#f7931a", forecast: "+6.8%", confidence: "78%" },
  { symbol: "ETH", icon: "eth", color: "#3b7bff", forecast: "+5.9%", confidence: "76%" },
  { symbol: "BNB", icon: "bnb", color: "#f0b90b", forecast: "+5.1%", confidence: "74%" },
  { symbol: "SOL", icon: "sol", color: "#1b2a55", forecast: "+7.6%", confidence: "72%" },
  { symbol: "XRP", icon: "x", color: "#23304d", forecast: "+4.9%", confidence: "71%" },
];

export const KEY_INSIGHTS = [
  { title: "Bitcoin Momentum Strengthens", icon: "trend", color: "#22e55e", text: "Rising on-chain activity and ETF inflows support continued upside." },
  { title: "AI Tokens in Focus", icon: "cpu", color: "#c04bff", text: "AI and data-related tokens show the highest sentiment growth at +12.4% (24h)." },
  { title: "DeFi Volatility Rises", icon: "alert", color: "#ff3b4e", text: "Increased market activity and leverage are driving higher short-term volatility in DeFi markets." },
];

// The ring is scaled to the total of these values, so they need not add up to exactly 100
export const CONFIDENCE_METER = [
  { label: "High (≥75%)", value: 78, color: "#10f06a" },
  { label: "Moderate (60–74%)", value: 16, color: "#1fa8ff" },
  { label: "Neutral (45–59%)", value: 4, color: "#ffd21a" },
  { label: "Low (<45%)", value: 2, color: "#ff5468" },
];

export const INTELLIGENCE_FEED = [
  { time: "12 min ago", icon: "trend", color: "#22e58b", text: "BTC likely to test $75,000 resistance within 7 days.", category: "Markets", confidence: "78%" },
  { time: "26 min ago", icon: "users", color: "#64748b", text: "Social sentiment for AI tokens increases +12.4% (24h).", category: "AI & Data", confidence: "76%" },
  { time: "41 min ago", icon: "link", color: "#22d3ee", text: "On-chain whale accumulation rises across ETH and SOL.", category: "On-Chain", confidence: "74%" },
  { time: "1 hour ago", icon: "layers", color: "#8b5cf6", text: "DeFi trading volumes up +18.9% with higher volatility.", category: "DeFi", confidence: "72%" },
  { time: "2 hours ago", icon: "globe", color: "#38bdf8", text: "Global risk sentiment improves, supporting crypto markets.", category: "Macro", confidence: "71%" },
];
