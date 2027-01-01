// Static sample data for the Prediction Intelligence page. Replace with API data when ready.
// `tone` matches the Card tones; `text` is the matching theme text class.

export const PREDICTION_HEADER = {
  eyebrow: "Prediction Intelligence",
  title: "Prediction Intelligence",
  subtitle:
    "Real-time prediction data from EdgeMarket (Web2 & Web3) and GatePredict's liquidity-backed prediction markets, giving a complete view of what people think will happen next.",
  features: [
    { label: "Market Predictions", icon: "zap", text: "text-accentCyan" },
    { label: "Multi-Source Intelligence", icon: "layers", text: "text-accentPurple" },
    { label: "Liquidity Backed", icon: "droplet", text: "text-accentCyan" },
    { label: "On-Chain Verifiable", icon: "link", text: "text-accentPurple" },
  ],
};

export const PREDICTION_SOURCES = [
  { name: "EdgeMarket Web2", note: "Community & Market Data", tone: "cyan", text: "text-accentCyan" },
  { name: "EdgeMarket Web3", note: "On-Chain Predictions", tone: "verify", text: "text-badgeVerify" },
  { name: "GatePredict", note: "Liquidity-Backed Markets", tone: "purple", text: "text-accentPurple" },
];

export const PREDICTION_STATS = [
  { label: "Total Predictions", value: "1,248,320", change: "+12.5% (24h)", icon: "bars", tone: "blue", text: "text-accentBlue" },
  { label: "Active Predictors", value: "154,233", change: "+9.3% (24h)", icon: "users", tone: "purple", text: "text-accentPurple" },
  { label: "Prediction Markets", value: "1,842", change: "+7.1% (24h)", icon: "layers", tone: "verify", text: "text-badgeVerify" },
  { label: "Liquidity (GP)", value: "$12.6M", change: "+18.4% (24h)", icon: "droplet", tone: "cyan", text: "text-accentCyan" },
];

export const PREDICTION_ACTIVITY = {
  ranges: ["7D", "30D", "90D", "1Y"],
  labels: ["May 8", "May 9", "May 10", "May 11", "May 12", "May 13", "May 14"],
  max: 120, // in thousands
  series: [
    { label: "EdgeMarket Web2", text: "text-accentCyan", values: [36, 45, 52, 55, 66, 64, 72, 85, 79, 76, 75, 82, 78, 89, 92, 104, 96, 93, 106, 108] },
    { label: "EdgeMarket Web3", text: "text-badgeVerify", values: [6, 10, 12, 11, 18, 17, 17, 24, 22, 20, 21, 27, 26, 31, 30, 36, 33, 34, 42, 42] },
    { label: "GatePredict (Liquidity)", text: "text-accentPurple", values: [20, 28, 30, 32, 40, 38, 44, 54, 50, 49, 50, 56, 53, 62, 61, 70, 66, 69, 78, 78] },
  ],
};

export const SOURCE_SHARE = {
  total: "1.25M",
  unit: "Predictions",
  segments: [
    { label: "EdgeMarket Web2", value: 48, text: "text-accentCyan" },
    { label: "EdgeMarket Web3", value: 28, text: "text-badgeVerify" },
    { label: "GatePredict", value: 24, text: "text-accentPurple" },
  ],
};

export const OPEN_MARKETS = [
  { market: "BTC > $100K by Jun 30, 2027", yes: 72, no: 28, volume: "$3,420,000" },
  { market: "ETH ETF approved in May 2027", yes: 65, no: 35, volume: "$2,180,000" },
  { market: "Fed rate cut before Jul 2027", yes: 58, no: 42, volume: "$1,960,000" },
  { market: "SOL > $200 in Q2 2027", yes: 61, no: 39, volume: "$1,240,000" },
  { market: "AI tokens market cap > $50B", yes: 53, no: 47, volume: "$980,000" },
];

export const TOP_TOPICS = [
  { topic: "Bitcoin", icon: "bitcoin", text: "text-accentOrange", markets: 328, conviction: "78%", trend: "+6.4%" },
  { topic: "Ethereum", icon: "eth", text: "text-accentIndigo", markets: 276, conviction: "72%", trend: "+5.8%" },
  { topic: "AI & Web3", icon: "cpu", text: "text-accentBlue", markets: 184, conviction: "68%", trend: "+9.1%" },
  { topic: "Markets (Macro)", icon: "bars", text: "text-accentPurple", markets: 162, conviction: "64%", trend: "+4.7%" },
  { topic: "DeFi", icon: "layers", text: "text-accentPurple", markets: 128, conviction: "61%", trend: "+3.9%" },
];

export const ECOSYSTEM = {
  title: "Prediction Intelligence Across the EdgeMarket Ecosystem",
  cards: [
    {
      name: "EdgeMarket Web2", note: "Community & Market Predictions", icon: "laptop", tone: "cyan", text: "text-accentCyan",
      points: ["Open prediction markets (off-chain)", "Broad topics and real-world events", "Community-driven insights & conviction"],
    },
    {
      name: "EdgeMarket Web3", note: "On-Chain Prediction Intelligence", icon: "box", tone: "verify", text: "text-badgeVerify",
      points: ["Decentralised and permissionless", "On-chain records and validation", "Transparent, tamper-proof outcomes"],
    },
    {
      name: "GatePredict", note: "Liquidity-Backed Prediction Markets", icon: "gate", tone: "purple", text: "text-accentPurple",
      points: ["Real-time, tradeable prediction markets", "Backed by on-chain liquidity (USDT)", "High-efficiency, verifiable market data"],
    },
  ],
};

export const LIQUIDITY_CTA = {
  title: "Powered by On-Chain Liquidity",
  text: "GatePredict adds real capital and liquidity to prediction markets, turning crowd insight into tradeable, verifiable intelligence.",
  button: "Explore GatePredict",
  href: "#",
};
