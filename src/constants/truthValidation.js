import { ROUTES } from "./routes";

export const TRUTH_HEADER = {
  breadcrumb: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Truth Validation" },
  ],
  eyebrow: "TRUTH VALIDATION",
  title: "Truth Validation",
  subtitle:
    "Community-validated outcomes, tamper-proof records and on-chain truth for a transparent and trusted intelligence layer.",
  image: {
    src: "/images/truth-validation-hero-v2.jpg",
    width: 1200,
    height: 800,
  },
  features: [
    { label: "Verified Outcomes", icon: "checkCircle", color: "#10b981" },
    { label: "Community Reviewed", icon: "users", color: "#a855f7" },
    { label: "On-Chain Proof", icon: "link", color: "#d946ef" },
    { label: "Tamper-Proof", icon: "layers", color: "#3b82f6" },
    { label: "Transparent", icon: "shieldCheck", color: "#22d3ee" },
  ],
};

export const TRUTH_STATS = [
  {
    id: "total-outcomes",
    label: "Total Outcomes",
    value: "2,341",
    change: "+18.2% (24h)",
    icon: "shieldCheck",
    tone: "verify",
    color: "#10b981",
  },
  {
    id: "validated-outcomes",
    label: "Validated Outcomes",
    value: "2,093",
    change: "+19.6% (24h)",
    icon: "badgeCheck",
    tone: "blue",
    color: "#38bdf8",
  },
  {
    id: "community-validators",
    label: "Community Validators",
    value: "154K",
    change: "+9.3% (24h)",
    icon: "users",
    tone: "purple",
    color: "#a855f7",
  },
  {
    id: "validation-rate",
    label: "Validation Rate",
    value: "89.4%",
    change: "+1.8% (24h)",
    icon: "target",
    tone: "cyan",
    color: "#22d3ee",
  },
  {
    id: "on-chain-records",
    label: "On-Chain Records",
    value: "2,093",
    change: "+18.9% (24h)",
    icon: "link",
    tone: "indigo",
    color: "#818cf8",
  },
];

export const VALIDATION_ACTIVITY = {
  title: "Validation Activity",
  infoLabel: "Daily outcomes, validations and on-chain records over time",
  defaultRange: "7D",
  ranges: ["7D", "30D", "90D", "1Y"],
  yTicks: [2500, 2000, 1500, 1000, 500, 0],
  max: 2500,
  seriesMeta: [
    { key: "outcomes", label: "Outcomes", color: "#22e58b" },
    { key: "validations", label: "Validations", color: "#38bdf8" },
    { key: "onChain", label: "On-Chain Records", color: "#c084fc" },
  ],
  data: {
    "7D": {
      labels: ["May 8", "May 9", "May 10", "May 11", "May 12", "May 13", "May 14"],
      series: {
        validations: [620, 740, 880, 1020, 1280, 1180, 1380, 1340, 1620, 1520, 1650, 1780, 1980, 2080, 2140],
        onChain: [420, 520, 620, 740, 880, 840, 960, 920, 1160, 1120, 1320, 1460, 1520, 1540, 1680],
        outcomes: [260, 310, 350, 390, 440, 420, 480, 470, 590, 580, 660, 720, 740, 780, 840],
      },
    },
    "30D": {
      labels: ["Apr 15", "Apr 20", "Apr 25", "Apr 30", "May 5", "May 10", "May 14"],
      series: {
        validations: [540, 680, 790, 950, 1100, 1240, 1310, 1450, 1520, 1680, 1740, 1890, 1960, 2050, 2180],
        onChain: [380, 460, 560, 680, 790, 890, 940, 1040, 1120, 1230, 1310, 1420, 1490, 1580, 1710],
        outcomes: [210, 260, 310, 360, 410, 450, 490, 530, 580, 620, 650, 700, 730, 770, 820],
      },
    },
    "90D": {
      labels: ["Feb 14", "Feb 28", "Mar 14", "Mar 28", "Apr 11", "Apr 25", "May 14"],
      series: {
        validations: [480, 590, 720, 860, 990, 1150, 1290, 1410, 1530, 1640, 1760, 1850, 1940, 2040, 2160],
        onChain: [320, 410, 510, 620, 730, 850, 950, 1060, 1150, 1240, 1330, 1410, 1500, 1600, 1690],
        outcomes: [190, 230, 280, 330, 380, 430, 470, 520, 570, 610, 640, 690, 730, 760, 810],
      },
    },
    "1Y": {
      labels: ["Jun", "Aug", "Oct", "Dec", "Feb", "Apr", "May"],
      series: {
        validations: [360, 490, 640, 780, 940, 1120, 1280, 1420, 1560, 1690, 1810, 1920, 2010, 2110, 2220],
        onChain: [250, 350, 460, 580, 700, 840, 960, 1070, 1180, 1280, 1370, 1460, 1550, 1640, 1740],
        outcomes: [150, 200, 250, 300, 360, 420, 470, 530, 580, 630, 670, 710, 750, 790, 850],
      },
    },
  },
};

export const VALIDATION_SOURCES = {
  title: "Validation Sources",
  total: "2,093",
  subtitle: "Validated Outcomes",
  items: [
    { label: "EdgeMarket Web2", value: 42, color: "#10e56f" },
    { label: "EdgeMarket Web3", value: 36, color: "#2563eb" },
    { label: "GatePredict", value: 22, color: "#a855f7" },
  ],
};

export const RECENT_VALIDATED_OUTCOMES = {
  title: "Recent Validated Outcomes",
  linkLabel: "View all",
  href: ROUTES.DATA_API_VALIDATED_OUTCOMES,
  rows: [
    { id: 1, market: "Bitcoin spot ETF approved?", result: "YES", date: "May 13, 2024", source: "Web3" },
    { id: 2, market: "Arbitrum token launch before Apr 2024?", result: "YES", date: "May 12, 2024", source: "Web2" },
    { id: 3, market: "Fed rate hike in May 2024?", result: "NO", date: "May 11, 2024", source: "Web2" },
    { id: 4, market: "Celestia TIA above $20 in Apr 2024?", result: "YES", date: "May 10, 2024", source: "GP" },
    { id: 5, market: "SEC approves Ethereum ETF in May 2024?", result: "PENDING", date: "—", source: "Web3" },
  ],
};

export const VALIDATION_BY_CATEGORY = {
  title: "Validation by Category",
  linkLabel: "View all",
  href: ROUTES.INTELLIGENCE_RANKINGS,
  rows: [
    { id: 1, category: "Crypto", icon: "bitcoin", color: "#f7931a", outcomes: 762, rate: 91.6 },
    { id: 2, category: "Markets", icon: "bars", color: "#38bdf8", outcomes: 406, rate: 88.9 },
    { id: 3, category: "Politics", icon: "landmark", color: "#60a5fa", outcomes: 318, rate: 89.3 },
    { id: 4, category: "AI & Tech", icon: "cpu", color: "#818cf8", outcomes: 277, rate: 87.8 },
    { id: 5, category: "Macro", icon: "globe", color: "#22d3ee", outcomes: 205, rate: 89.1 },
  ],
};

export const VALIDATION_PROCESS = {
  title: "Validation Process",
  steps: [
    {
      step: "1. Outcome",
      description: "An event or question reaches resolution.",
      icon: "chat",
      tone: "cyan",
      color: "#22d3ee",
    },
    {
      step: "2. Community Review",
      description: "The community submits evidence and verifies the result.",
      icon: "users",
      tone: "purple",
      color: "#a855f7",
    },
    {
      step: "3. Validation",
      description: "Consensus is reached based on clear, transparent criteria.",
      icon: "shieldCheck",
      tone: "verify",
      color: "#10b981",
    },
    {
      step: "4. On-Chain Record",
      description: "A cryptographic record (Merkle root) is anchored on-chain.",
      icon: "layers",
      tone: "blue",
      color: "#3b82f6",
    },
    {
      step: "5. Truth Data",
      description: "A permanent, tamper-proof source of truth for AI and the market.",
      icon: "database",
      tone: "gold",
      color: "#f59e0b",
    },
  ],
};

export const ON_CHAIN_TRUTH = {
  title: "On-Chain Truth and Transparency",
  description:
    "Validated outcomes are cryptographically anchored on-chain, creating a permanent, verifiable and tamper-proof record of truth.",
  pillars: [
    { label: "Immutable Records", icon: "checkCircle", color: "#10b981" },
    { label: "Merkle Proofs", icon: "layers", color: "#a855f7" },
    { label: "Verifiable On-Chain", icon: "link", color: "#3b82f6" },
    { label: "Open & Auditable", icon: "shieldCheck", color: "#22d3ee" },
  ],
};

export const TRUTH_CTA = {
  title: "Turn Validated Truth into Intelligence",
  description:
    "Access a growing library of verified, on-chain outcomes for research, trading, AI models and real-world applications.",
  buttonLabel: "Explore Validated Data",
  href: ROUTES.DATA_API_VALIDATED_OUTCOMES,
};
