import { ROUTES } from "./routes";

export const OVERVIEW_HEADER = {
  eyebrow: "INTELLIGENCE OVERVIEW",
  title: "Intelligence Overview",
  subtitle: "A real-time view of prediction, validation and social intelligence across Web3.",
  lastUpdatedLabel: "Last updated: Just now",
  filterLabel: "Filter",
};

/** Stat id → illustration name (tone comes from the stat). */
export const OVERVIEW_STAT_ILLUSTRATIONS = {
  "active-predictions": "zap",
  "community-conviction": "users",
  "validated-outcomes": "shield",
  "community-participants": "pulse",
  "active-markets": "cube",
  "data-points": "database",
};

export const OVERVIEW_STATS = [
  {
    id: "active-predictions",
    label: "Active Predictions",
    value: "1,248",
    delta: "12.5%",
    trend: "up",
    tone: "blue",
    sparkline: [36, 35, 48, 39, 50, 49, 45, 57, 50, 60, 55, 58, 67, 77, 65, 70, 80, 89],
  },
  {
    id: "community-conviction",
    label: "Community Conviction",
    value: "78.4%",
    delta: "5.7%",
    trend: "up",
    tone: "purple",
    sparkline: [47, 44, 60, 39, 61, 49, 47, 48, 55, 68, 55, 66, 70, 65, 71, 61, 63, 68],
  },
  {
    id: "validated-outcomes",
    label: "Validated Outcomes",
    value: "2,341",
    delta: "18.2%",
    trend: "up",
    tone: "verify",
    sparkline: [39, 36, 37, 46, 46, 46, 59, 60, 53, 63, 65, 75, 75, 69, 86, 71, 80, 90],
  },
  {
    id: "community-participants",
    label: "Community Participants",
    value: "154K",
    delta: "9.3%",
    trend: "up",
    tone: "orange",
    highlightValue: true,
    sparkline: [22, 33, 26, 45, 50, 49, 60, 50, 63, 64, 67, 68, 81, 87, 79, 87, 76, 95],
  },
  {
    id: "active-markets",
    label: "Active Markets",
    value: "98",
    delta: "7.1%",
    trend: "up",
    tone: "blue",
    sparkline: [43, 52, 51, 43, 47, 55, 45, 56, 52, 54, 55, 71, 61, 66, 71, 83, 69, 79],
  },
  {
    id: "data-points",
    label: "Data Points (24h)",
    value: "3.62M",
    delta: "14.6%",
    trend: "up",
    tone: "cyan",
    sparkline: [46, 55, 56, 59, 50, 55, 56, 69, 73, 59, 62, 66, 68, 75, 80, 76, 73, 83],
  },
];

export const STAT_DELTA_CAPTION = "vs yesterday";

export const ACTIVITY_RANGES = [
  { id: "7D", label: "7D" },
  { id: "30D", label: "30D" },
  { id: "90D", label: "90D" },
  { id: "1Y", label: "1Y" },
];

export const ACTIVITY_SERIES_META = [
  { id: "predictions", label: "Predictions", tone: "blue" },
  { id: "validations", label: "Validations", tone: "verify" },
  { id: "social", label: "Social Signals", tone: "purple" },
  { id: "participants", label: "Participants", tone: "orange" },
];

export const INTELLIGENCE_ACTIVITY = {
  title: "Intelligence Activity",
  infoLabel: "Daily intelligence events across EdgeMarket",
  defaultRange: "7D",
  yTicks: [0, 1000, 2000, 3000, 4000],
  ranges: {
    "7D": {
      xLabels: ["May 8", "May 9", "May 10", "May 11", "May 12", "May 13", "May 14"],
      series: {
        predictions: [2153, 2364, 2573, 2459, 2338, 2357, 2448, 2366, 2809, 2834, 2847, 2762, 2599, 2674, 2709, 3039, 2899, 2879, 2872, 2840, 2978, 3017, 3136, 3255, 3213, 3250, 3114, 3496],
        validations: [1382, 1329, 1388, 1386, 1336, 1240, 1475, 1593, 1522, 1556, 1415, 1365, 1405, 1416, 1652, 1542, 1531, 1760, 1587, 1454, 1598, 1533, 1749, 1902, 1838, 1736, 1589, 1653],
        social: [870, 1104, 1083, 1111, 943, 888, 1066, 1198, 1254, 1277, 1249, 1170, 1018, 1126, 1178, 1187, 1220, 1248, 1183, 1259, 1362, 1331, 1536, 1580, 1538, 1337, 1276, 1318],
        participants: [458, 495, 567, 589, 551, 484, 522, 579, 515, 608, 626, 578, 558, 534, 529, 650, 598, 646, 640, 545, 560, 673, 678, 612, 587, 561, 652, 653],
      },
    },
    "30D": {
      xLabels: ["Apr 15", "Apr 20", "Apr 25", "Apr 30", "May 5", "May 10", "May 14"],
      series: {
        predictions: [2073, 2455, 2576, 2437, 2265, 2316, 2233, 2329, 2810, 2758, 2690, 2775, 2576, 2803, 2925, 2839, 2916, 2906, 2826, 2932, 2885, 3082, 3113, 3454, 3228, 3204, 3232, 3421, 3386, 3699],
        validations: [1350, 1435, 1462, 1291, 1353, 1252, 1232, 1532, 1432, 1544, 1584, 1481, 1388, 1473, 1561, 1701, 1538, 1633, 1490, 1471, 1642, 1646, 1736, 1817, 1827, 1640, 1661, 1665, 1745, 1870],
        social: [939, 1046, 1067, 1146, 1027, 1039, 1090, 1015, 1174, 1299, 1241, 1011, 978, 1092, 1092, 1219, 1210, 1319, 1286, 1284, 1144, 1368, 1441, 1347, 1490, 1449, 1242, 1458, 1414, 1521],
        participants: [569, 583, 501, 522, 504, 463, 455, 509, 601, 515, 572, 526, 451, 509, 586, 606, 555, 666, 608, 618, 511, 571, 574, 689, 599, 549, 575, 658, 683, 639],
      },
    },
    "90D": {
      xLabels: ["Feb 14", "Feb 28", "Mar 14", "Mar 28", "Apr 11", "Apr 25", "May 14"],
      series: {
        predictions: [2074, 2488, 2428, 2453, 2172, 2139, 2434, 2477, 2486, 2862, 2729, 2728, 2450, 2797, 2651, 3074, 2989, 2922, 2938, 3054, 2888, 2978, 3256, 3213, 3140, 3097, 3040, 3168, 3347, 3479],
        validations: [1423, 1368, 1456, 1335, 1327, 1206, 1301, 1312, 1589, 1566, 1434, 1458, 1559, 1358, 1635, 1602, 1647, 1710, 1531, 1535, 1618, 1779, 1674, 1837, 1769, 1694, 1603, 1621, 1617, 1712],
        social: [847, 1096, 1013, 959, 879, 1030, 1073, 1113, 1107, 1131, 1110, 1089, 986, 1093, 1138, 1392, 1426, 1290, 1156, 1301, 1182, 1282, 1283, 1405, 1392, 1338, 1238, 1350, 1320, 1468],
        participants: [443, 522, 484, 465, 474, 448, 510, 539, 605, 604, 595, 588, 503, 508, 637, 555, 647, 618, 504, 599, 621, 621, 671, 693, 581, 605, 587, 648, 681, 719],
      },
    },
    "1Y": {
      xLabels: ["Jun", "Aug", "Oct", "Dec", "Feb", "Apr", "May"],
      series: {
        predictions: [2230, 2490, 2491, 2484, 2267, 2186, 2301, 2532, 2588, 2926, 2814, 2789, 2780, 2880, 2961, 2933, 3293, 3261, 3123, 3127, 3254, 3191, 3579, 3476],
        validations: [1231, 1364, 1527, 1354, 1451, 1492, 1391, 1440, 1547, 1636, 1632, 1537, 1520, 1397, 1497, 1606, 1774, 1623, 1644, 1465, 1515, 1655, 1846, 1881],
        social: [992, 992, 1085, 1045, 989, 879, 1105, 1032, 1310, 1338, 1089, 1138, 1199, 1276, 1245, 1293, 1315, 1462, 1229, 1294, 1231, 1417, 1610, 1448],
        participants: [545, 539, 605, 564, 469, 547, 504, 477, 511, 592, 570, 521, 484, 527, 561, 671, 566, 654, 638, 523, 651, 660, 723, 649],
      },
    },
  },
};

export const GLOBAL_SENTIMENT = {
  title: "Global Sentiment",
  headline: { value: "68%", label: "Bullish", caption: "Overall Sentiment" },
  breakdown: [
    { id: "bullish", label: "Bullish", value: 68, tone: "verify" },
    { id: "neutral", label: "Neutral", value: 21, tone: "muted" },
    { id: "bearish", label: "Bearish", value: 11, tone: "danger" },
  ],
  overTime: {
    title: "Sentiment Over Time",
    tone: "verify",
    yTicks: [0, 50, 100],
    xLabels: ["7D", "30D", "90D"],
    data: [53, 57, 68, 60, 53, 53, 52, 52, 56, 70, 59, 67, 54, 56, 64, 62, 66, 74, 70, 67, 66, 74, 78, 73, 74, 60, 70, 67, 76, 78],
  },
};

export const TRENDING_MARKETS = {
  title: "Trending Markets",
  viewAllHref: ROUTES.TRENDING_MARKETS,
  footerLabel: "Explore Trending Markets",
  columns: { rank: "#", market: "Market", conviction: "Conviction", activity: "24h Activity" },
  rows: [
    { id: "btc-100k", market: "Bitcoin above $100K by Jun 30, 2024", conviction: 72, activity: "12.4K", delta: "24%" },
    { id: "eth-etf", market: "Ethereum ETF approval in May 2024", conviction: 65, activity: "8.7K", delta: "18%" },
    { id: "sol-200", market: "Solana breaks $200 in Q2 2024", conviction: 61, activity: "6.1K", delta: "15%" },
    { id: "ai-cap", market: "AI tokens market cap >$50B in 2024", conviction: 58, activity: "5.3K", delta: "12%" },
    { id: "us-rate", market: "US rate cut before July 2024", conviction: 53, activity: "4.6K", delta: "9%" },
  ],
};

export const TOP_SUBJECTS = {
  title: "Top Subjects",
  viewAllHref: ROUTES.SOCIAL_INTELLIGENCE,
  footerLabel: "Explore All Subjects",
  columns: { rank: "#", subject: "Subject", mentions: "Mentions", sentiment: "Sentiment" },
  rows: [
    { id: "bitcoin", subject: "Bitcoin", tone: "orange", mentions: "24.3K", sentiment: "78%" },
    { id: "ethereum", subject: "Ethereum", tone: "indigo", mentions: "18.7K", sentiment: "72%" },
    { id: "ai-web3", subject: "AI & Web3", tone: "gold", mentions: "12.1K", sentiment: "68%" },
    { id: "defi", subject: "DeFi", tone: "gold", mentions: "9.8K", sentiment: "64%" },
    { id: "layer-2", subject: "Layer 2", tone: "muted", mentions: "7.6K", sentiment: "61%" },
  ],
};

export const OUTCOME_RESULT_VARIANTS = {
  yes: "verify",
  no: "danger",
  pending: "orange",
};

export const RECENT_OUTCOMES = {
  title: "Recent Validated Outcomes",
  viewAllHref: ROUTES.TRUTH_VALIDATION,
  footerLabel: "Explore Validated Outcomes",
  columns: { outcome: "Outcome", result: "Result", validated: "Validated" },
  rows: [
    { id: "btc-etf", outcome: "Bitcoin spot ETF approved in Jan 2024", result: "yes", validated: "May 13, 2024" },
    { id: "arb-token", outcome: "Arbitrum token launch before Apr 2024", result: "yes", validated: "May 12, 2024" },
    { id: "fed-hike", outcome: "Fed rate hike in May 2024", result: "no", validated: "May 11, 2024" },
    { id: "tia-20", outcome: "Celestia TIA above $20 in Apr 2024", result: "yes", validated: "May 10, 2024" },
    { id: "eth-etf-sec", outcome: "SEC approves Ethereum ETF in May 2024", result: "pending", validated: null },
  ],
};

export const AI_INSIGHTS = {
  title: "AI Insights",
  subtitle: "AI-generated analysis of aggregated intelligence",
  summary:
    "Community sentiment remains strongly bullish on Bitcoin and Ethereum in the short term, driven by ETF narratives and macro optimism. AI tokens and infrastructure projects continue to gain traction, while DeFi sentiment shows steady improvement.",
  footerLabel: "Explore AI Insights",
  href: ROUTES.AI_INSIGHTS,
  image: "/images/ai-neural-brain.png",
};

export const INTELLIGENCE_HEATMAP = {
  title: "Intelligence Heatmap",
  viewAllLabel: "View full map",
  viewAllHref: ROUTES.GLOBAL_SENTIMENT,
  /** Glowing activity flares on the map: position by longitude / latitude, intensity 0–1. */
  hotspots: [
    { id: "us-west", lon: -121, lat: 38, intensity: 1, tone: "orange" },
    { id: "us-east", lon: -78, lat: 40, intensity: 0.7, tone: "blue" },
    { id: "europe", lon: 6, lat: 50, intensity: 0.9, tone: "orange" },
    { id: "middle-east", lon: 46, lat: 28, intensity: 0.6, tone: "blue" },
    { id: "siberia", lon: 85, lat: 56, intensity: 0.55, tone: "blue" },
    { id: "south-asia", lon: 78, lat: 22, intensity: 0.6, tone: "blue" },
    { id: "east-asia", lon: 119, lat: 33, intensity: 1, tone: "orange" },
    { id: "japan", lon: 138, lat: 36, intensity: 0.65, tone: "orange" },
    { id: "south-east-asia", lon: 105, lat: 6, intensity: 0.6, tone: "orange" },
    { id: "south-america", lon: -55, lat: -15, intensity: 0.6, tone: "blue" },
    { id: "africa", lon: 18, lat: 2, intensity: 0.5, tone: "blue" },
    { id: "australia", lon: 148, lat: -30, intensity: 0.5, tone: "blue" },
  ],
  regions: {
    title: "Top Regions by Activity",
    items: [
      { id: "north-america", label: "North America", value: 28.4 },
      { id: "asia", label: "Asia", value: 26.7 },
      { id: "europe", label: "Europe", value: 22.1 },
      { id: "south-america", label: "South America", value: 12.6 },
      { id: "africa", label: "Africa", value: 10.2 },
    ],
  },
  activityByType: {
    title: "Activity by Type (24h)",
    items: [
      { id: "predictions", label: "Predictions", value: 42, tone: "blue" },
      { id: "validations", label: "Validations", value: 28, tone: "verify" },
      { id: "social", label: "Social Signals", value: 20, tone: "purple" },
      { id: "other", label: "Other", value: 10, tone: "orange" },
    ],
  },
};

export const OVERVIEW_CTA = {
  title: "Build the future with verified intelligence",
  description:
    "Join a growing ecosystem of investors, builders, researchers and institutions using EdgeMarket intelligence to create real-world impact.",
  ctaLabel: "Partner with EdgeMarket",
  href: ROUTES.PARTNER,
};
