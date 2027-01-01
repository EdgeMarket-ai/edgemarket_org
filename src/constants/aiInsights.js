// Static sample data for the AI Insights page. Replace with API data when ready.

export const AI_HEADER = {
  breadcrumb: [{ label: "Home", href: "/" }, { label: "AI Insights" }],
  eyebrow: "AI INSIGHTS",
  title: "AI Insights",
  subtitle:
    "AI-powered market, social and on-chain intelligence, turning global data into actionable insights, forecasts and opportunities in real time.",
  image: "/images/ai-insights-hero.jpg",
};

export const SOCIAL_INSIGHTS_HEADER = {
  subPageLabel: "Social Insights",
  title: "Social Insights",
  subtitle:
    "Real-time social sentiment, trending narratives and community intelligence from X, Telegram, TikTok, YouTube, Reddit and Web3 communities.",
  image: "/images/ai-social-insights-hero.jpg",
};

export const ONCHAIN_INSIGHTS_HEADER = {
  subPageLabel: "On-Chain Insights",
  title: "On-Chain Insights",
  subtitle:
    "Real-time blockchain data, wallet activity, capital flows and on-chain signals that reveal market trends, whale movements and emerging opportunities.",
  image: "/images/ai-onchain-insights-hero.jpg",
};

export const SECTOR_INSIGHTS_HEADER = {
  subPageLabel: "Sector Insights",
  title: "Sector Insights",
  subtitle:
    "Real-time intelligence across key crypto and Web3 sectors, with performance, market flows, sentiment and AI-driven opportunities.",
  image: "/images/ai-sector-insights-hero.jpg",
};

export const FORECASTS_HEADER = {
  subPageLabel: "Forecasts",
  title: "Forecasts",
  subtitle:
    "AI-driven market, sector and event forecasts with probability, direction and confidence scores, powered by on-chain, social and prediction market data.",
  image: "/images/ai-forecasts-hero.jpg",
};

export const AI_REPORTS_HEADER = {
  subPageLabel: "AI Reports",
  title: "AI Reports",
  subtitle:
    "In-depth, AI-generated intelligence reports that combine market, on-chain, social and sector data to deliver actionable insights and forward-looking analysis.",
  image: "/images/ai-reports-hero.jpg",
};

export const SOCIAL_INSIGHTS_STATS = [
  { label: "Social Mentions", value: "2.48M", change: "+18.9% (24h)", icon: "chat", color: "#22e58b" },
  { label: "Engagements", value: "12.6M", change: "+22.4% (24h)", icon: "users", color: "#38bdf8" },
  { label: "Trending Topics", value: "48", change: "+9 (24h)", icon: "hash", color: "#c04bff" },
  { label: "Social Sentiment", value: "72% Bullish", change: "+5 pp (24h)", icon: "bars", color: "#ffc21a" },
  { label: "Active Communities", value: "1,284", change: "+6.8% (24h)", icon: "share", color: "#22d3ee" },
];

export const ONCHAIN_INSIGHTS_STATS = [
  { label: "On-Chain Transactions", value: "84.6M", change: "+23.4% (24h)", icon: "layers", color: "#22e58b" },
  { label: "Active Wallets", value: "3.92M", change: "+12.8% (24h)", icon: "wallet", color: "#38bdf8" },
  { label: "Whale Transactions", value: "1,248", change: "+18.9% (24h)", icon: "fish", color: "#c04bff" },
  { label: "Net Capital Flow", value: "$742.6M", change: "+27.4% (24h)", icon: "swap", color: "#ffc21a" },
  { label: "Smart Contract Events", value: "496.3K", change: "+15.6% (24h)", icon: "fileCode", color: "#22d3ee" },
];

export const SECTOR_INSIGHTS_STATS = [
  { label: "Total Sectors", value: "8", change: "+0 (24h)", icon: "layers", color: "#22e58b" },
  { label: "Avg. Sector Return", value: "+6.82%", note: "(24h)", icon: "bars", color: "#38bdf8" },
  { label: "Top Sector", value: "AI & Data", change: "+12.64% (24h)", icon: "award", color: "#c04bff" },
  { label: "Total Sector Volume", value: "$48.72B", change: "+18.9% (24h)", icon: "swap", color: "#ffc21a" },
  { label: "Sector Sentiment", value: "78% Bullish", change: "+4 pp (24h)", icon: "trend", color: "#22d3ee" },
];

export const FORECASTS_STATS = [
  { label: "Active Forecasts", value: "1,428", change: "+18.7% (24h)", icon: "target", color: "#22e58b" },
  { label: "Forecast Accuracy", value: "78.4%", change: "+3.6 pp", icon: "checkCircle", color: "#38bdf8" },
  { label: "Correct Forecasts", value: "1,118", change: "+21.3%", icon: "bars", color: "#c04bff" },
  { label: "Avg. Timeframe", value: "7.2 Days", note: "Forecast Horizon", icon: "clock", color: "#ffc21a" },
  { label: "Markets Covered", value: "12", note: "Crypto • Sectors • Events", icon: "layers", color: "#22d3ee" },
];

export const AI_REPORTS_STATS = [
  { label: "Total Reports", value: "326", change: "+21.7% (24h)", icon: "layers", color: "#22e58b" },
  { label: "Accuracy Rate", value: "82.6%", change: "+3.9 pp", icon: "checkCircle", color: "#38bdf8" },
  { label: "New Reports (24h)", value: "18", change: "+38.5%", icon: "bars", color: "#c04bff" },
  { label: "Avg. Read Time", value: "6.4 Min", note: "Deep Analysis", icon: "clock", color: "#ffc21a" },
  { label: "Report Readers", value: "48.2K", change: "+27.9% (24h)", icon: "users", color: "#22d3ee" },
];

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

export const SOCIAL_INSIGHTS_DATA = {
  sentiment: {
    title: "Social Sentiment",
    value: "72%",
    label: "Bullish",
    items: [
      { label: "Bullish", value: 72, delta: "+5 pp", up: true, color: "#10e56f" },
      { label: "Neutral", value: 18, delta: "-2 pp", up: false, color: "#94a3b8" },
      { label: "Bearish", value: 10, delta: "-3 pp", up: false, color: "#ef4444" },
    ],
  },
  trend: {
    title: "Sentiment Trend",
    defaultRange: "7D",
    ranges: ["24H", "7D", "30D", "90D", "1Y"],
    yTicks: [80, 75, 70, 65, 60, 55],
    min: 55,
    max: 80,
    data: {
      "24H": {
        labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "Now"],
        values: [66, 68, 67, 70, 69, 71, 72],
        headline: "72%",
        delta: "+3 pp",
      },
      "7D": {
        labels: ["May 8", "May 12", "May 16", "May 20", "May 24", "May 28", "Jun 1", "Jun 7"],
        values: [60, 64, 62, 66, 65, 68, 67, 70, 69, 73, 71, 75, 74, 72],
        headline: "72%",
        delta: "+5 pp",
      },
      "30D": {
        labels: ["May 8", "May 14", "May 20", "May 26", "Jun 1", "Jun 7"],
        values: [58, 61, 63, 66, 69, 72],
        headline: "72%",
        delta: "+8 pp",
      },
      "90D": {
        labels: ["Mar 15", "Apr 1", "Apr 15", "May 1", "May 15", "Jun 7"],
        values: [57, 60, 64, 67, 70, 72],
        headline: "72%",
        delta: "+11 pp",
      },
      "1Y": {
        labels: ["Jul", "Sep", "Nov", "Jan", "Mar", "May", "Jun"],
        values: [56, 59, 62, 65, 68, 70, 72],
        headline: "72%",
        delta: "+16 pp",
      },
    },
  },
  narratives: [
    { rank: 1, title: "Bitcoin to $75K", count: "428K" },
    { rank: 2, title: "AI Tokens Momentum", count: "312K" },
    { rank: 3, title: "DeFi Activity Surge", count: "276K" },
    { rank: 4, title: "ETH ETF Inflows", count: "198K" },
    { rank: 5, title: "Web3 Gaming Growth", count: "156K" },
  ],
  signals: [
    { symbol: "BTC", icon: "bitcoin", color: "#f7931a", status: "Bullish", change: "+18.9%" },
    { symbol: "ETH", icon: "eth", color: "#3b7bff", status: "Bullish", change: "+12.4%" },
    { symbol: "BNB", icon: "bnb", color: "#f0b90b", status: "Bullish", change: "+9.8%" },
    { symbol: "SOL", icon: "sol", color: "#1b2a55", status: "Bullish", change: "+9.1%" },
    { symbol: "XRP", icon: "x", color: "#23304d", status: "Neutral", change: "+2.6%" },
  ],
  influencers: [
    { initials: "AD", name: "Altcoin Daily", followers: "2.1M followers", status: "Bullish", score: "85%", color: "#2563eb" },
    { initials: "CB", name: "Coin Bureau", followers: "2.4M followers", status: "Bullish", score: "78%", color: "#f59e0b" },
    { initials: "WS", name: "Wale Swoosh", followers: "920K followers", status: "Bullish", score: "74%", color: "#8b5cf6" },
  ],
  activity: {
    title: "Social Activity",
    defaultMetric: "Mentions",
    metrics: ["Mentions", "Engagements", "Posts"],
    yTicks: ["2.5M", "2.0M", "1.5M", "1.0M", "500K", "0"],
    xLabels: ["May 8", "May 12", "May 16", "May 20", "May 24", "May 28", "Jun 1", "Jun 7"],
    series: {
      Mentions: [24, 30, 26, 34, 38, 32, 42, 40, 48, 45, 55, 62, 52, 72, 68, 82, 76, 94],
      Engagements: [32, 36, 30, 42, 46, 38, 50, 48, 58, 54, 66, 70, 62, 78, 74, 88, 84, 96],
      Posts: [18, 22, 20, 28, 30, 26, 34, 32, 38, 36, 44, 48, 42, 56, 52, 64, 60, 72],
    },
  },
  sources: {
    title: "Social Sources Distribution",
    total: "2.48M",
    subtitle: "Mentions",
    items: [
      { label: "X (Twitter)", value: 42, color: "#3b82f6" },
      { label: "Telegram", value: 24, color: "#22d3ee" },
      { label: "YouTube", value: 12, color: "#ef4444" },
      { label: "TikTok", value: 10, color: "#ec4899" },
      { label: "Reddit", value: 7, color: "#f59e0b" },
      { label: "Other", value: 5, color: "#8b5cf6" },
    ],
  },
  feed: [
    { time: "5 min ago", source: "x", color: "#64748b", text: "Growing discussion: BTC likely to test $75,000 this week.", sentiment: "Bullish", engagement: "42.8K" },
    { time: "12 min ago", source: "telegram", color: "#38bdf8", text: "AI tokens seeing increased community activity and new listings.", sentiment: "Bullish", engagement: "28.4K" },
    { time: "26 min ago", source: "youtube", color: "#ef4444", text: "ETH ETF inflows driving renewed bullish sentiment.", sentiment: "Bullish", engagement: "24.1K" },
    { time: "41 min ago", source: "reddit", color: "#f97316", text: "DeFi trading volumes up across major protocols.", sentiment: "Neutral", engagement: "18.7K" },
    { time: "1 hour ago", source: "tiktok", color: "#ec4899", text: "Web3 gaming narratives gaining strong momentum.", sentiment: "Bullish", engagement: "15.9K" },
  ],
};

export const ONCHAIN_INSIGHTS_DATA = {
  activityTrend: {
    title: "On-Chain Activity Trend",
    defaultRange: "7D",
    ranges: ["24H", "7D", "30D", "90D", "1Y"],
    yTicks: [100, 90, 80, 70, 60, 50],
    min: 50,
    max: 100,
    data: {
      "24H": {
        labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "Now"],
        values: [72, 74, 76, 79, 81, 83, 84.6],
        headline: "84.6M",
        delta: "+12.4%",
      },
      "7D": {
        labels: ["May 8", "May 12", "May 16", "May 20", "May 24", "May 28", "Jun 1", "Jun 7"],
        values: [58, 65, 62, 70, 66, 73, 78, 74, 80, 79, 88, 82, 84.6],
        headline: "84.6M",
        delta: "+23.4%",
      },
      "30D": {
        labels: ["May 8", "May 14", "May 20", "May 26", "Jun 1", "Jun 7"],
        values: [54, 60, 65, 72, 78, 84.6],
        headline: "84.6M",
        delta: "+28.1%",
      },
      "90D": {
        labels: ["Mar 15", "Apr 1", "Apr 15", "May 1", "May 15", "Jun 7"],
        values: [51, 58, 64, 70, 77, 84.6],
        headline: "84.6M",
        delta: "+34.5%",
      },
      "1Y": {
        labels: ["Jul", "Sep", "Nov", "Jan", "Mar", "May", "Jun"],
        values: [50, 56, 62, 68, 74, 80, 84.6],
        headline: "84.6M",
        delta: "+69.2%",
      },
    },
  },
  capitalFlow: {
    title: "Capital Flow (24h)",
    headline: "+$742.6M",
    rows: [
      { label: "Inflow", value: "$1.26B", type: "in" },
      { label: "Outflow", value: "$517.4M", type: "out" },
      { label: "Net Flow", value: "+$742.6M", type: "net" },
    ],
    bars: [-24, 38, 22, -16, 48, 30, -32, 54, 42, 66, 74, 58],
  },
  whaleActivity: {
    title: "Whale Activity",
    count: "1,248",
    subtitle: "Transactions (24h)",
    change: "+18.9%",
    metrics: [
      { label: "Total Value", value: "$3.76B" },
      { label: "Avg. Size", value: "$3.01M" },
      { label: "Largest Tx", value: "$128.4M" },
      { label: "Unique Whales", value: "642" },
    ],
  },
  topSignals: [
    { rank: 1, symbol: "BTC", icon: "bitcoin", color: "#f7931a", signal: "Accumulation", tone: "verify", details: "+24,560 BTC to long-term wallets" },
    { rank: 2, symbol: "ETH", icon: "eth", color: "#3b7bff", signal: "Whale Inflow", tone: "verify", details: "+118,420 ETH from exchanges" },
    { rank: 3, symbol: "BNB", icon: "bnb", color: "#f0b90b", signal: "Net Inflow", tone: "verify", details: "+$94.6M net capital inflow" },
    { rank: 4, symbol: "SOL", icon: "sol", color: "#1b2a55", signal: "Increased Activity", tone: "blue", details: "+38.9% tx volume (24h)" },
    { rank: 5, symbol: "XRP", icon: "x", color: "#23304d", signal: "Large Transfer", tone: "purple", details: "+180.0M XRP moved (~$112.4M)" },
  ],
  metricsOverview: [
    { label: "New Wallets", value: "412.8K", change: "+14.7%", icon: "wallet", color: "#c04bff" },
    { label: "Tx Volume", value: "$12.46B", change: "+26.1%", icon: "swap", color: "#38bdf8" },
    { label: "Contract Interactions", value: "2.84M", change: "+17.9%", icon: "code", color: "#22d3ee" },
    { label: "Active Contracts", value: "362.1K", change: "+12.3%", icon: "layers", color: "#3b82f6" },
  ],
  networks: {
    title: "On-Chain Activity by Network",
    total: "84.6M",
    subtitle: "Transactions",
    items: [
      { label: "BNB Smart Chain", count: "32.8M", share: "38.8%", value: 38.8, color: "#f59e0b" },
      { label: "Ethereum", count: "20.1M", share: "23.7%", value: 23.7, color: "#3b82f6" },
      { label: "Solana", count: "12.4M", share: "14.7%", value: 14.7, color: "#a855f7" },
      { label: "Base", count: "7.6M", share: "9.0%", value: 9.0, color: "#10e56f" },
      { label: "Arbitrum", count: "6.2M", share: "7.3%", value: 7.3, color: "#ec4899" },
      { label: "Other", count: "5.5M", share: "6.5%", value: 6.5, color: "#94a3b8" },
    ],
  },
  tokenFlows: [
    { rank: 1, symbol: "BTC", icon: "bitcoin", color: "#f7931a", flow: "+$412.8M", change: "+28.4%" },
    { rank: 2, symbol: "ETH", icon: "eth", color: "#3b7bff", flow: "+$186.7M", change: "+16.9%" },
    { rank: 3, symbol: "BNB", icon: "bnb", color: "#f0b90b", flow: "+$94.6M", change: "+14.2%" },
    { rank: 4, symbol: "SOL", icon: "sol", color: "#1b2a55", flow: "+$62.1M", change: "+11.8%" },
    { rank: 5, symbol: "USDT", icon: "usdt", color: "#10b981", flow: "+$58.3M", change: "+9.6%" },
  ],
  contractActivity: [
    { category: "DeFi", icon: "layers", color: "#38bdf8", interactions: "1.12M", change: "+22.6%" },
    { category: "NFTs", icon: "image", color: "#c084fc", interactions: "286.4K", change: "+18.1%" },
    { category: "Gaming", icon: "gamepad", color: "#10e56f", interactions: "148.9K", change: "+12.9%" },
    { category: "AI & Data", icon: "cpu", color: "#a855f7", interactions: "98.7K", change: "+31.4%" },
    { category: "Other", icon: "chat", color: "#94a3b8", interactions: "412.6K", change: "+10.8%" },
  ],
  feed: [
    { time: "5 min ago", network: "ETH", icon: "eth", color: "#3b7bff", event: "Large whale deposit to accumulation wallet", value: "+28,420 ETH", signal: "Accumulation", tone: "verify" },
    { time: "12 min ago", network: "BNB", icon: "bnb", color: "#f0b90b", event: "Major capital inflow to DeFi protocols", value: "+$46.8M", signal: "Capital Inflow", tone: "verify" },
    { time: "26 min ago", network: "SOL", icon: "sol", color: "#1b2a55", event: "On-chain activity up +38.9% (24h)", value: "—", signal: "Increased Activity", tone: "blue" },
    { time: "41 min ago", network: "BTC", icon: "bitcoin", color: "#f7931a", event: "2,500 BTC moved from exchange to cold wallet", value: "+$181.2M", signal: "Exchange Outflow", tone: "purple" },
    { time: "1 hour ago", network: "XRP", icon: "x", color: "#23304d", event: "Large transfer between unknown wallets", value: "+180.0M XRP", signal: "Large Transfer", tone: "purple" },
  ],
};

export const SECTOR_INSIGHTS_DATA = {
  sectors: [
    { rank: 1, name: "AI & Data", icon: "cpu", color: "#a855f7", change: "+12.64%", pct: 12.64, marketCap: "$412.6B", volume: "$11.84B", driver: "AI token momentum, new listings" },
    { rank: 2, name: "DeFi", icon: "layers", color: "#38bdf8", change: "+9.71%", pct: 9.71, marketCap: "$98.7B", volume: "$8.21B", driver: "TVL growth and protocol activity" },
    { rank: 3, name: "Gaming", icon: "gamepad", color: "#10e56f", change: "+8.92%", pct: 8.92, marketCap: "$56.4B", volume: "$4.98B", driver: "New game launches and user growth" },
    { rank: 4, name: "Layer 1", icon: "box", color: "#60a5fa", change: "+7.36%", pct: 7.36, marketCap: "$758.3B", volume: "$12.46B", driver: "Strong network activity and inflows" },
    { rank: 5, name: "Layer 2", icon: "layers", color: "#c084fc", change: "+6.88%", pct: 6.88, marketCap: "$47.2B", volume: "$3.21B", driver: "Higher transactions and ecosystem growth" },
    { rank: 6, name: "RWA", icon: "landmark", color: "#818cf8", change: "+5.41%", pct: 5.41, marketCap: "$23.9B", volume: "$2.38B", driver: "Tokenised asset inflows" },
    { rank: 7, name: "Infra & Tools", icon: "code", color: "#22d3ee", change: "+4.93%", pct: 4.93, marketCap: "$62.8B", volume: "$4.09B", driver: "Developer tooling adoption" },
    { rank: 8, name: "Memes", icon: "dog", color: "#f59e0b", change: "+2.87%", pct: 2.87, marketCap: "$56.1B", volume: "$1.55B", driver: "Retail social trading spikes" },
  ],
  marketShareTop: [
    { name: "Layer 1", share: "37.9%", flex: 38, bg: "bg-[#1d4ed8]" },
    { name: "AI & Data", share: "20.6%", flex: 21, bg: "bg-[#7e22ce]" },
    { name: "DeFi", share: "10.5%", flex: 12, bg: "bg-[#15803d]" },
  ],
  marketShareBottom: [
    { name: "Gaming", share: "8.7%", flex: 9, bg: "bg-[#d97706]" },
    { name: "Infra & Tools", share: "7.8%", flex: 8, bg: "bg-[#0891b2]" },
    { name: "Layer 2", share: "6.4%", flex: 7, bg: "bg-[#be185d]" },
    { name: "Memes", share: "5.6%", flex: 6, bg: "bg-[#0284c7]" },
    { name: "RWA", share: "3.5%", flex: 5, bg: "bg-[#6d28d9]" },
  ],
  aiInsights: [
    {
      name: "AI & Data",
      icon: "cpu",
      tone: "verify",
      color: "#10b981",
      status: "Bullish",
      text: "Strongest sector momentum with +12.64% (24h), driven by rising demand for AI and data infrastructure.",
    },
    {
      name: "DeFi",
      icon: "layers",
      tone: "blue",
      color: "#38bdf8",
      status: "Bullish",
      text: "TVL and trading volumes increasing, with renewed protocol activity and capital inflows.",
    },
    {
      name: "Gaming",
      icon: "gamepad",
      tone: "gold",
      color: "#f59e0b",
      status: "Bullish",
      text: "Growing social and on-chain activity, supported by new game releases and user adoption.",
    },
    {
      name: "RWA",
      icon: "landmark",
      tone: "purple",
      color: "#a855f7",
      status: "Neutral",
      text: "Steady growth with increasing on-chain asset tokenisation and institutional interest.",
    },
  ],
  feed: [
    { time: "5 min ago", sector: "AI & Data", icon: "cpu", color: "#a855f7", insight: "Major AI protocol announces new product upgrade, sector up +12.64%.", impact: "Bullish" },
    { time: "18 min ago", sector: "DeFi", icon: "layers", color: "#38bdf8", insight: "DeFi TVL increases by +7.8% to $98.7B, strong capital inflows.", impact: "Bullish" },
    { time: "32 min ago", sector: "Gaming", icon: "gamepad", color: "#10e56f", insight: "New Web3 game launch drives +8.9% sector gain and higher user activity.", impact: "Bullish" },
    { time: "47 min ago", sector: "Layer 1", icon: "box", color: "#f59e0b", insight: "On-chain activity up +15.2% across major Layer 1 networks.", impact: "Bullish" },
    { time: "1 hour ago", sector: "RWA", icon: "landmark", color: "#818cf8", insight: "Institutional interest in tokenised assets increases, sector up +5.41%.", impact: "Neutral" },
  ],
};

export const FORECASTS_DATA = {
  performance: {
    title: "Forecast Performance",
    defaultRange: "7D",
    ranges: ["24H", "7D", "30D", "90D", "1Y"],
    yTicks: [90, 85, 80, 75, 70, 65],
    min: 65,
    max: 90,
    data: {
      "24H": {
        labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "Now"],
        values: [75.2, 76.0, 75.8, 77.1, 77.8, 78.1, 78.4],
        headline: "78.4%",
        sublabel: "Accuracy",
      },
      "7D": {
        labels: ["May 8", "May 12", "May 16", "May 20", "May 24", "May 28", "Jun 1", "Jun 7"],
        values: [69, 72.5, 72, 74.5, 73.5, 76.5, 75.8, 77, 79.5, 78.8, 82, 80.5, 82.4],
        headline: "78.4%",
        sublabel: "Accuracy",
      },
      "30D": {
        labels: ["May 8", "May 14", "May 20", "May 26", "Jun 1", "Jun 7"],
        values: [68, 70.5, 73, 75.2, 77.4, 78.4],
        headline: "78.4%",
        sublabel: "Accuracy",
      },
      "90D": {
        labels: ["Mar 15", "Apr 1", "Apr 15", "May 1", "May 15", "Jun 7"],
        values: [66, 69, 72, 74.5, 76.8, 78.4],
        headline: "78.4%",
        sublabel: "Accuracy",
      },
      "1Y": {
        labels: ["Jul", "Sep", "Nov", "Jan", "Mar", "May", "Jun"],
        values: [65.5, 68, 70.5, 73, 75.5, 77.2, 78.4],
        headline: "78.4%",
        sublabel: "Accuracy",
      },
    },
  },
  distribution: {
    title: "Forecast Distribution",
    total: "1,428",
    subtitle: "Forecasts",
    items: [
      { label: "Market (Crypto)", value: 42.6, color: "#3b82f6" },
      { label: "Sector", value: 18.9, color: "#a855f7" },
      { label: "On-Chain", value: 12.7, color: "#10e56f" },
      { label: "Social", value: 9.6, color: "#f59e0b" },
      { label: "Macro / Events", value: 8.4, color: "#ef4444" },
      { label: "Other", value: 7.8, color: "#94a3b8" },
    ],
  },
  topForecasts: [
    { rank: 1, asset: "BTC", icon: "bitcoin", color: "#f7931a", prediction: "$75,000", up: true, probability: "68%", confidence: "High" },
    { rank: 2, asset: "ETH", icon: "eth", color: "#3b7bff", prediction: "$3,900", up: true, probability: "66%", confidence: "High" },
    { rank: 3, asset: "BNB", icon: "bnb", color: "#f0b90b", prediction: "$740", up: true, probability: "64%", confidence: "High" },
    { rank: 4, asset: "SOL", icon: "sol", color: "#1b2a55", prediction: "$210", up: true, probability: "62%", confidence: "Moderate" },
    { rank: 5, asset: "XRP", icon: "x", color: "#23304d", prediction: "$1.20", up: true, probability: "58%", confidence: "Moderate" },
  ],
  categories: [
    { name: "Crypto Markets", count: "602 Forecasts", accuracy: "78.9% Accuracy", icon: "bitcoin", tone: "verify", color: "#10b981" },
    { name: "Sectors", count: "270 Forecasts", accuracy: "76.4% Accuracy", icon: "layers", tone: "purple", color: "#a855f7" },
    { name: "On-Chain", count: "182 Forecasts", accuracy: "77.1% Accuracy", icon: "link", tone: "blue", color: "#38bdf8" },
    { name: "Macro / Events", count: "164 Forecasts", accuracy: "80.2% Accuracy", icon: "calendar", tone: "gold", color: "#f59e0b" },
  ],
  latestFilters: ["All", "Crypto", "Sectors", "On-Chain", "Events"],
  latest: [
    { time: "12 min ago", category: "Crypto", market: "BTC", icon: "bitcoin", color: "#f7931a", forecast: "Test $75,000", up: true, probability: "68%", confidence: "High" },
    { time: "18 min ago", category: "Sectors", market: "AI & Data Sector", icon: "layers", color: "#a855f7", forecast: "+12.4% (7D)", up: true, probability: "71%", confidence: "High" },
    { time: "32 min ago", category: "On-Chain", market: "ETH", icon: "eth", color: "#3b7bff", forecast: "To $3,900", up: true, probability: "66%", confidence: "High" },
    { time: "47 min ago", category: "Sectors", market: "DeFi Sector", icon: "layers", color: "#38bdf8", forecast: "+9.8% (7D)", up: true, probability: "64%", confidence: "Moderate" },
    { time: "1 hour ago", category: "Events", market: "CPI (US)", icon: "globe", color: "#ef4444", forecast: "Lower than 3.2%", up: false, probability: "58%", confidence: "Moderate" },
  ],
  overview: [
    { label: "Bullish Forecasts", value: 62, color: "#10e56f", type: "bull" },
    { label: "Bearish Forecasts", value: 24, color: "#ef4444", type: "bear" },
    { label: "Neutral Forecasts", value: 14, color: "#94a3b8", type: "neutral" },
  ],
  feed: [
    { time: "6 min ago", type: "Market", insight: "BTC likely to test $75,000 within 7 days on rising on-chain activity.", probability: "68%", confidence: "High" },
    { time: "14 min ago", type: "Sector", insight: "AI & Data sector may gain +12.4% (7D) driven by renewed demand.", probability: "71%", confidence: "High" },
    { time: "27 min ago", type: "On-Chain", insight: "Increased ETH accumulation by large wallets, bullish for price.", probability: "66%", confidence: "High" },
    { time: "39 min ago", type: "Macro", insight: "US CPI expected to come in lower than 3.2%, positive for risk assets.", probability: "58%", confidence: "Moderate" },
    { time: "55 min ago", type: "Event", insight: "Higher probability (64%) of a BTC ETF inflow this week.", probability: "64%", confidence: "Moderate" },
  ],
};

export const AI_REPORTS_DATA = {
  featured: {
    badge: "Featured Report",
    title: "BTC Market Outlook — Q1 2027",
    description:
      "AI analysis of market, on-chain, social and macro data with key scenarios, targets and risk levels.",
    date: "Dec 16, 2026",
    category: "Market",
    readTime: "8 Min Read",
    ctaLabel: "Read Report",
    points: [28, 34, 30, 42, 48, 44, 56, 52, 66, 62, 74, 82],
  },
  highlights: [
    { label: "Bullish Scenario", text: "BTC potential range: $75,000 – $92,000", prob: "62% Prob.", color: "#10e56f", type: "bull" },
    { label: "Base Scenario", text: "Consolidation: $68,000 – $75,000", prob: "24% Prob.", color: "#94a3b8", type: "base" },
    { label: "Bearish Scenario", text: "Risk of pullback: $60,000 – $64,000", prob: "14% Prob.", color: "#ef4444", type: "bear" },
  ],
  categories: [
    { name: "Market Reports", count: "(86)", icon: "bitcoin", tone: "gold", color: "#f59e0b" },
    { name: "Sector Reports", count: "(54)", icon: "layers", tone: "purple", color: "#a855f7" },
    { name: "On-Chain Reports", count: "(48)", icon: "link", tone: "blue", color: "#38bdf8" },
    { name: "Social Reports", count: "(42)", icon: "users", tone: "cyan", color: "#22d3ee" },
    { name: "Macro Reports", count: "(36)", icon: "calendar", tone: "blue", color: "#60a5fa" },
    { name: "Special Reports", count: "(60)", icon: "sparkles", tone: "purple", color: "#c084fc" },
  ],
  latest: [
    {
      title: "ETH Ecosystem Report — Growth & Catalysts",
      description: "On-chain activity, ETF flows and ecosystem expansion.",
      date: "Dec 16, 2026",
      category: "Sector",
      readTime: "7 Min Read",
      sentiment: "Bullish",
      icon: "eth",
      color: "#3b7bff",
      tone: "blue",
    },
    {
      title: "AI & Data Sector — 2027 Outlook",
      description: "Market size, key projects, capital flows and adoption trends.",
      date: "Dec 15, 2026",
      category: "Sector",
      readTime: "9 Min Read",
      sentiment: "Bullish",
      icon: "cpu",
      color: "#a855f7",
      tone: "purple",
    },
    {
      title: "Macro Report — US CPI & Market Impact",
      description: "Inflation outlook, Fed policy and crypto market scenarios.",
      date: "Dec 15, 2026",
      category: "Macro",
      readTime: "8 Min Read",
      sentiment: "Neutral",
      icon: "globe",
      color: "#22d3ee",
      tone: "cyan",
    },
  ],
  recent: [
    { rank: 1, title: "BTC Market Outlook — Q1 2027", category: "Market", market: "BTC", icon: "layers", color: "#38bdf8", sentiment: "Bullish", published: "Dec 16, 2026", readTime: "8 Min" },
    { rank: 2, title: "ETH Ecosystem Report — Growth & Catalysts", category: "Sector", market: "ETH", icon: "layers", color: "#a855f7", sentiment: "Bullish", published: "Dec 16, 2026", readTime: "7 Min" },
    { rank: 3, title: "AI & Data Sector — 2027 Outlook", category: "Sector", market: "AI & Data", icon: "layers", color: "#a855f7", sentiment: "Bullish", published: "Dec 15, 2026", readTime: "9 Min" },
    { rank: 4, title: "On-Chain Activity Report — Capital Flows", category: "On-Chain", market: "Multi", icon: "link", color: "#22d3ee", sentiment: "Neutral", published: "Dec 15, 2026", readTime: "6 Min" },
    { rank: 5, title: "Macro Report — US CPI & Market Impact", category: "Macro", market: "Macro", icon: "landmark", color: "#38bdf8", sentiment: "Neutral", published: "Dec 15, 2026", readTime: "8 Min" },
  ],
};
