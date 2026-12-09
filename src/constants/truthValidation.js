import { ROUTES } from "./routes";
import {
  LuBox,
  LuCircleCheckBig,
  LuClock3,
  LuEye,
  LuFileCheck,
  LuFileSearch,
  LuLink,
  LuScale,
  LuShieldCheck,
  LuUsers,
  LuUsersRound,
} from "react-icons/lu";

export const TRUTH_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Truth Validation" },
  ],
  title: "Truth Validation",
  tagline: "What actually happened, validated by the community",
  description:
    "Explore validated outcomes across Web3. Community validators review evidence, reach consensus and lock the truth on-chain for transparency you can trust.",
  image: { src: "/images/truth-shield.png", width: 1200, height: 840 },
  imageClassName: "w-60 md:w-72 xl:w-88 2xl:w-96",
  imageSizes: "(min-width: 1536px) 384px, (min-width: 1280px) 352px, 288px",
};

export const TRUTH_STAT_ICON_MAP = {
  "validated-outcomes": LuShieldCheck,
  "validation-rate": LuUsersRound,
  "active-validators": LuUsers,
  "disputes-raised": LuScale,
  "avg-validation-time": LuClock3,
};

export const TRUTH_STATS = [
  { id: "validated-outcomes", label: "Validated Outcomes", value: "2,341", delta: "18.2%", trend: "up", tone: "verify" },
  { id: "validation-rate", label: "Validation Rate", value: "94.7%", delta: "3.6%", trend: "up", tone: "purple" },
  { id: "active-validators", label: "Active Validators", value: "8,756", delta: "12.4%", trend: "up", tone: "blue" },
  { id: "disputes-raised", label: "Disputes Raised", value: "68", delta: "8.7%", trend: "down", tone: "orange", deltaTone: "danger" },
  // Faster validation is good news, so a drop in time is shown in green.
  { id: "avg-validation-time", label: "Avg. Validation Time", value: "3h 42m", delta: "11.5%", trend: "down", tone: "cyan", deltaTone: "verify" },
];

export const TRUTH_STAT_CAPTION = "vs yesterday";

/** In-page section tabs; each one scrolls to its section. */
export const TRUTH_TABS = [
  { id: "outcomes", label: "Validated Outcomes", href: "#outcomes" },
  { id: "activity", label: "Validation Activity", href: "#validation-activity" },
  { id: "disputes", label: "Disputes", href: "#validation-status" },
  { id: "validators", label: "Validators", href: "#validation-principles" },
  { id: "methodology", label: "Methodology", href: "#how-it-works" },
];

export const TRUTH_FILTERS_LABEL = "Filters";

/** Validation status → label, caption and tone for the status cell and charts. */
export const VALIDATION_STATUSES = {
  validated: { label: "Validated", caption: "On-chain", tone: "verify" },
  "in-review": { label: "In Review", caption: "Pending", tone: "blue" },
  disputed: { label: "Disputed", caption: "Under review", tone: "orange" },
  rejected: { label: "Rejected", caption: "Closed", tone: "danger" },
};

export const OUTCOME_FILTERS = {
  searchPlaceholder: "Search outcomes or markets...",
  categories: [
    { value: "all", label: "All Categories" },
    { value: "Crypto", label: "Crypto" },
    { value: "Macro", label: "Macro" },
    { value: "AI", label: "AI" },
    { value: "DeFi", label: "DeFi" },
  ],
  statuses: [
    { value: "all", label: "All Status" },
    { value: "validated", label: "Validated" },
    { value: "in-review", label: "In Review" },
    { value: "disputed", label: "Disputed" },
    { value: "rejected", label: "Rejected" },
  ],
  times: [
    { value: "all", label: "All Time" },
    { value: "3", label: "Last 3 days" },
    { value: "7", label: "Last 7 days" },
    { value: "30", label: "Last 30 days" },
  ],
  sorts: [
    { value: "latest", label: "Sort by: Latest" },
    { value: "oldest", label: "Sort by: Oldest" },
    { value: "validators", label: "Sort by: Validators" },
  ],
};

export const OUTCOMES_TABLE = {
  caption: "Validated outcomes",
  columns: {
    market: "Market / Question",
    outcome: "Outcome",
    result: "Result",
    status: "Validation Status",
    validators: "Validators",
    validated: "Validated",
    evidence: "Evidence",
  },
  finalLabel: "Final",
  evidenceLabel: "View evidence",
  emptyLabel: "No outcomes match your filters.",
  totalOutcomes: 2341,
  pageSize: 6,
};

/** Sample first page of validated outcomes (replace with API data). `daysAgo` drives the time filter. */
export const VALIDATED_OUTCOMES = [
  {
    id: "btc-100k",
    question: "Bitcoin above $100K by Jun 30, 2024?",
    category: "Crypto",
    icon: "bitcoin",
    outcome: "yes",
    result: "yes",
    status: "validated",
    validators: { count: 128, sample: ["AK", "MR", "JT"] },
    validatedDate: "May 13, 2024",
    validatedTime: "10:24 AM",
    daysAgo: 1,
    evidenceHref: "#evidence-btc-100k",
  },
  {
    id: "eth-etf",
    question: "Ethereum ETF approval in May 2024?",
    category: "Crypto",
    icon: "ethereum",
    outcome: "yes",
    result: "yes",
    status: "validated",
    validators: { count: 102, sample: ["SL", "DN", "PW"] },
    validatedDate: "May 12, 2024",
    validatedTime: "03:15 PM",
    daysAgo: 2,
    evidenceHref: "#evidence-eth-etf",
  },
  {
    id: "sol-200",
    question: "Solana breaks $200 in Q2 2024?",
    category: "Crypto",
    icon: "solana",
    outcome: "yes",
    result: "yes",
    status: "validated",
    validators: { count: 80, sample: ["RB", "EH", "KC"] },
    validatedDate: "May 10, 2024",
    validatedTime: "11:40 AM",
    daysAgo: 4,
    evidenceHref: "#evidence-sol-200",
  },
  {
    id: "us-rate-cut",
    question: "US rate cut before July 2024?",
    category: "Macro",
    icon: "macro",
    outcome: "yes",
    result: "no",
    status: "validated",
    validators: { count: 114, sample: ["TM", "LG", "OV"] },
    validatedDate: "May 9, 2024",
    validatedTime: "09:30 AM",
    daysAgo: 5,
    evidenceHref: "#evidence-us-rate-cut",
  },
  {
    id: "ai-cap",
    question: "AI tokens market cap > $50B in 2024?",
    category: "AI",
    icon: "ai",
    outcome: "yes",
    result: "yes",
    status: "validated",
    validators: { count: 92, sample: ["NZ", "CF", "YA"] },
    validatedDate: "May 8, 2024",
    validatedTime: "07:50 PM",
    daysAgo: 6,
    evidenceHref: "#evidence-ai-cap",
  },
  {
    id: "defi-tvl",
    question: "Total value locked in DeFi > $150B in Q2 2024?",
    category: "DeFi",
    icon: "gaming", // the design shows a purple gamepad avatar on this row
    outcome: "no",
    result: "no",
    status: "validated",
    validators: { count: 70, sample: ["JR", "WS", "BE"] },
    validatedDate: "May 7, 2024",
    validatedTime: "02:18 PM",
    daysAgo: 7,
    evidenceHref: "#evidence-defi-tvl",
  },
];

export const VALIDATION_STATUS_OVERVIEW = {
  title: "Validation Status Overview",
  items: [
    { id: "validated", label: "Validated", value: 76.2, count: "2,341", tone: "verify" },
    { id: "in-review", label: "In Review", value: 15.8, count: "487", tone: "blue" },
    { id: "disputed", label: "Disputed", value: 4.1, count: "126", tone: "orange" },
    { id: "rejected", label: "Rejected", value: 3.9, count: "116", tone: "danger" },
  ],
};

export const OUTCOME_TYPES = {
  title: "Outcome Types",
  items: [
    { id: "yes", label: "Yes / True", value: 56.6, tone: "verify" },
    { id: "no", label: "No / False", value: 28.7, tone: "danger" },
    { id: "other", label: "Other", value: 14.7, tone: "muted" },
  ],
};

export const VALIDATION_ACTIVITY = {
  title: "Validation Activity Over Time",
  infoLabel: "Daily validation outcomes by status",
  defaultRange: "7D",
  ranges: [
    { id: "7D", label: "7D" },
    { id: "30D", label: "30D" },
    { id: "90D", label: "90D" },
    { id: "1Y", label: "1Y" },
  ],
  yTicks: [0, 300, 600, 900, 1200],
  seriesMeta: [
    { id: "validated", label: "Validated", tone: "verify" },
    { id: "inReview", label: "In Review", tone: "blue" },
    { id: "disputed", label: "Disputed", tone: "orange" },
    { id: "rejected", label: "Rejected", tone: "danger" },
  ],
  data: {
    "7D": {
      xLabels: ["May 8", "May 9", "May 10", "May 11", "May 12", "May 13", "May 14"],
      series: {
        validated: [878, 901, 923, 890, 885, 897, 897, 928, 933, 930, 892, 915, 925, 971, 960, 917, 965, 981],
        inReview: [481, 498, 466, 438, 460, 434, 465, 484, 463, 474, 463, 504, 504, 522, 501, 494, 476, 481],
        disputed: [270, 283, 275, 254, 226, 226, 243, 244, 265, 234, 243, 232, 270, 271, 226, 219, 243, 237],
        rejected: [169, 156, 143, 157, 156, 140, 144, 161, 184, 166, 136, 148, 154, 158, 181, 148, 162, 166],
      },
    },
    "30D": {
      xLabels: ["Apr 15", "Apr 20", "Apr 25", "Apr 30", "May 5", "May 10", "May 14"],
      series: {
        validated: [865, 910, 883, 899, 865, 889, 899, 916, 950, 931, 902, 944, 931, 951, 968, 947, 921, 982],
        inReview: [450, 473, 509, 460, 444, 435, 458, 508, 478, 484, 459, 477, 535, 512, 506, 508, 457, 473],
        disputed: [266, 275, 251, 233, 243, 254, 239, 279, 269, 242, 226, 221, 233, 276, 236, 239, 217, 251],
        rejected: [154, 152, 147, 161, 128, 138, 163, 182, 170, 147, 168, 147, 151, 166, 167, 143, 146, 163],
      },
    },
    "90D": {
      xLabels: ["Feb 14", "Feb 28", "Mar 14", "Mar 28", "Apr 11", "Apr 25", "May 14"],
      series: {
        validated: [884, 880, 895, 911, 909, 901, 922, 932, 908, 892, 888, 946, 955, 979, 926, 947, 940, 969],
        inReview: [457, 525, 460, 475, 475, 493, 503, 516, 516, 506, 457, 493, 531, 539, 495, 503, 505, 502],
        disputed: [255, 258, 264, 250, 217, 242, 271, 276, 263, 233, 239, 240, 249, 271, 230, 241, 208, 242],
        rejected: [149, 149, 168, 152, 150, 166, 150, 149, 157, 163, 140, 145, 186, 182, 167, 176, 152, 175],
      },
    },
    "1Y": {
      xLabels: ["Jun", "Aug", "Oct", "Dec", "Feb", "Apr", "May"],
      series: {
        validated: [865, 895, 917, 912, 904, 887, 917, 919, 908, 915, 929, 942, 956, 978, 939, 923, 939, 947],
        inReview: [450, 484, 499, 472, 445, 488, 521, 499, 466, 444, 494, 448, 518, 518, 487, 503, 446, 472],
        disputed: [248, 244, 274, 235, 219, 218, 256, 259, 259, 244, 241, 255, 259, 245, 245, 218, 207, 237],
        rejected: [159, 147, 151, 146, 153, 150, 165, 178, 161, 168, 168, 142, 187, 184, 155, 159, 164, 185],
      },
    },
  },
  /** Today's totals under the chart. */
  summary: [
    { id: "validated", label: "Validated", value: "312", tone: "verify", delta: "18.2%", trend: "up", deltaTone: "verify" },
    { id: "in-review", label: "In Review", value: "67", tone: "blue", delta: "12.6%", trend: "up", deltaTone: "verify" },
    { id: "disputed", label: "Disputed", value: "9", tone: "orange", delta: "6.3%", trend: "down", deltaTone: "danger" },
    { id: "rejected", label: "Rejected", value: "11", tone: "danger", delta: "4.7%", trend: "down", deltaTone: "danger" },
  ],
};

export const AVERAGE_VALIDATION_TIME = {
  title: "Average Validation Time",
  headline: { value: "3h 42m", delta: "11.5%", trend: "down", deltaTone: "verify", caption: "vs yesterday" },
  yTicks: [0, 2, 4, 6],
  xLabels: ["May 8", "May 9", "May 10", "May 11", "May 12", "May 13", "May 14"],
  /** Hours per sample. */
  data: [3.44, 3.77, 3.98, 3.78, 3.59, 3.19, 3.34, 3.36, 3.85, 3.95, 3.69, 3.47, 3.06, 3.47],
  footnote: "Average time from market resolution to final community validation.",
};

export const VALIDATION_STEP_ICON_MAP = {
  evidence: LuFileCheck,
  review: LuUsersRound,
  consensus: LuCircleCheckBig,
  onchain: LuBox,
};

export const HOW_VALIDATION_WORKS = {
  title: "How community validation works",
  steps: [
    {
      id: "evidence",
      title: "Evidence Submitted",
      description: "When a market resolves, evidence is collected from trusted sources and submitted.",
      tone: "blue",
    },
    {
      id: "review",
      title: "Community Review",
      description: "Validators review evidence, assess accuracy and discuss any concerns.",
      tone: "indigo",
    },
    {
      id: "consensus",
      title: "Consensus Reached",
      description: "When consensus is reached, the outcome is marked as validated.",
      tone: "verify",
    },
    {
      id: "onchain",
      title: "On-Chain Verified",
      description: "The final outcome is recorded on-chain for permanence and transparency.",
      tone: "orange",
    },
  ],
};

export const VALIDATION_PRINCIPLE_ICON_MAP = {
  transparent: LuEye,
  community: LuUsersRound,
  evidence: LuFileSearch,
  onchain: LuLink,
};

export const VALIDATION_PRINCIPLES = {
  title: "Validation Principles",
  items: [
    { id: "transparent", title: "Transparent", description: "Open process, clear evidence and public results." },
    { id: "community", title: "Community Driven", description: "Decentralized validators from across Web3." },
    { id: "evidence", title: "Evidence Based", description: "Decisions backed by credible, verifiable sources." },
    { id: "onchain", title: "On-Chain Verified", description: "Final outcomes anchored on-chain for permanence." },
  ],
  linkLabel: "Learn more about our methodology",
  linkHref: "#documentation",
};
