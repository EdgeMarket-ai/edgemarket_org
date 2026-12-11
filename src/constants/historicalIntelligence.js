import {
  LuBrainCircuit,
  LuCodeXml,
  LuGitBranch,
  LuLayers,
  LuShieldCheck,
  LuUsers,
} from "react-icons/lu";
import { ROUTES } from "./routes";

export const HISTORICAL_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Historical Intelligence" },
  ],
  title: "Historical Intelligence",
  tagline: "Track how forecasts and community sentiment changed, and see what actually happened.",
  image: { src: "/images/historical-archive.png", width: 1560, height: 925 },
};

/** "← Back" link on the Historical Intelligence sub-pages (Compare Signals, Verify a Record). */
export const HISTORICAL_BACK_LINK = {
  label: "Back to Historical Intelligence",
  href: ROUTES.HISTORICAL_INTELLIGENCE,
};

/** Pill under the hero copy; `hint` is the tooltip / screen-reader explanation behind its info icon. */
export const HISTORICAL_DATA_BADGE = {
  label: "Illustrative data",
  hint: "Sample records shown for illustration. Live history will come from the EdgeMarket Data API.",
};

/**
 * "Today" for the sample records, so the period filter gives the same results whenever the page is opened.
 * Swap for the current date once records come from the API.
 */
export const HISTORICAL_AS_OF = "2026-12-10";

export const HISTORICAL_TOPICS = {
  "modular-infrastructure": { label: "Modular infrastructure", icon: LuLayers, tone: "blue" },
  "protocol-upgrades": { label: "Protocol upgrades", icon: LuGitBranch, tone: "cyan" },
  "developer-tooling": { label: "Developer tooling", icon: LuCodeXml, tone: "indigo" },
};

/** Record types: where each record comes from, the tone of its result chip, and the page that explains it. */
export const HISTORICAL_RECORD_TYPES = {
  "truth-validation": {
    label: "Truth Validation",
    icon: LuShieldCheck,
    tone: "verify",
    href: ROUTES.TRUTH_VALIDATION,
  },
  "prediction-intelligence": {
    label: "Prediction Intelligence",
    icon: LuBrainCircuit,
    tone: "blue",
    href: ROUTES.PREDICTION_INTELLIGENCE,
  },
  "social-intelligence": {
    label: "Social Intelligence",
    icon: LuUsers,
    tone: "purple",
    href: ROUTES.SOCIAL_INTELLIGENCE,
  },
};

export const HISTORICAL_FILTERS = {
  searchPlaceholder: "Search historical records",
  topics: [
    { value: "all", label: "All topics" },
    ...Object.entries(HISTORICAL_TOPICS).map(([value, topic]) => ({ value, label: topic.label })),
  ],
  types: [
    { value: "all", label: "All intelligence types" },
    { value: "prediction-intelligence", label: "Prediction Intelligence" },
    { value: "truth-validation", label: "Truth Validation" },
    { value: "social-intelligence", label: "Social Intelligence" },
  ],
  /** `days` is the look-back window from HISTORICAL_AS_OF (null = no limit). */
  periods: [
    { value: "7d", label: "Last 7 days", days: 7 },
    { value: "30d", label: "Last 30 days", days: 30 },
    { value: "90d", label: "Last 90 days", days: 90 },
    { value: "12m", label: "Last 12 months", days: 365 },
    { value: "all", label: "All time", days: null },
  ],
  defaultPeriod: "90d",
};

/** Timeline step kinds → chip tone. Only the kinds listed in TIMELINE_LEGEND appear in the legend. */
export const TIMELINE_STEP_TONES = {
  forecast: "blue",
  signal: "purple",
  evidence: "muted",
  outcome: "verify",
};

export const TIMELINE_LEGEND = [
  { id: "forecast", label: "Forecast", tone: "blue" },
  { id: "signal", label: "Community signal", tone: "purple" },
  { id: "outcome", label: "Validated outcome", tone: "verify" },
];

export const TIMELINE_COPY = {
  eyebrow: "Intelligence timeline",
  subtitle: "An example of how expectations evolved before a milestone was validated.",
  yearNote: (year) => `Dates are ${year}.`,
};

/**
 * One milestone timeline per topic. "All topics" shows `HISTORICAL_FEATURED_TOPIC`.
 * steps: [{ id, date (ISO), title, kind (see TIMELINE_STEP_TONES), value }]
 */
export const HISTORICAL_TIMELINES = {
  "modular-infrastructure": {
    title: "Modular infrastructure adoption",
    steps: [
      { id: "mi-open", date: "2026-09-15", title: "Forecast opens", kind: "forecast", value: "42% YES" },
      { id: "mi-support", date: "2026-10-04", title: "Support rises", kind: "signal", value: "61% positive votes" },
      { id: "mi-shift", date: "2026-10-28", title: "Forecast shifts", kind: "forecast", value: "67% YES" },
      { id: "mi-evidence", date: "2026-11-18", title: "Evidence submitted", kind: "evidence", value: "Release notes reviewed" },
      { id: "mi-outcome", date: "2026-12-02", title: "Outcome validated", kind: "outcome", value: "YES" },
    ],
  },
  "protocol-upgrades": {
    title: "Protocol upgrade activation",
    steps: [
      { id: "pu-open", date: "2026-05-06", title: "Forecast opens", kind: "forecast", value: "31% YES" },
      { id: "pu-support", date: "2026-07-12", title: "Support rises", kind: "signal", value: "54% positive votes" },
      { id: "pu-shift", date: "2026-07-30", title: "Forecast shifts", kind: "forecast", value: "38% YES" },
      { id: "pu-evidence", date: "2026-08-14", title: "Evidence submitted", kind: "evidence", value: "Activation delay reviewed" },
      { id: "pu-outcome", date: "2026-08-21", title: "Outcome validated", kind: "outcome", value: "NO" },
    ],
  },
  "developer-tooling": {
    title: "Developer SDK general availability",
    steps: [
      { id: "dt-open", date: "2026-03-03", title: "Forecast opens", kind: "forecast", value: "48% YES" },
      { id: "dt-support", date: "2026-04-09", title: "Support rises", kind: "signal", value: "68% positive votes" },
      { id: "dt-shift", date: "2026-05-27", title: "Forecast shifts", kind: "forecast", value: "72% YES" },
      { id: "dt-evidence", date: "2026-06-10", title: "Evidence submitted", kind: "evidence", value: "Changelog reviewed" },
      { id: "dt-outcome", date: "2026-06-18", title: "Outcome validated", kind: "outcome", value: "YES" },
    ],
  },
};

export const HISTORICAL_FEATURED_TOPIC = "modular-infrastructure";

export const HISTORICAL_RECORDS_TABLE = {
  title: "Historical records",
  caption: "Historical intelligence records",
  columns: {
    date: "Date",
    topic: "Topic",
    type: "Record type",
    result: "Recorded result",
  },
  openLabel: "Open record",
  emptyLabel: "No records match your filters. Try a longer time period.",
};

/** Sample records, newest first (replace with API data). The result chip takes the record type's tone. */
export const HISTORICAL_RECORDS = [
  { id: "rec-mi-validated", date: "2026-12-02", topic: "modular-infrastructure", type: "truth-validation", result: "YES validated" },
  { id: "rec-mi-forecast", date: "2026-10-28", topic: "modular-infrastructure", type: "prediction-intelligence", result: "67% YES" },
  { id: "rec-mi-signal", date: "2026-10-04", topic: "modular-infrastructure", type: "social-intelligence", result: "61% positive votes" },
  { id: "rec-pu-validated", date: "2026-08-21", topic: "protocol-upgrades", type: "truth-validation", result: "NO validated" },
  { id: "rec-pu-forecast", date: "2026-07-30", topic: "protocol-upgrades", type: "prediction-intelligence", result: "38% YES" },
  { id: "rec-pu-signal", date: "2026-07-12", topic: "protocol-upgrades", type: "social-intelligence", result: "54% positive votes" },
  { id: "rec-dt-validated", date: "2026-06-18", topic: "developer-tooling", type: "truth-validation", result: "YES validated" },
  { id: "rec-dt-forecast", date: "2026-05-27", topic: "developer-tooling", type: "prediction-intelligence", result: "72% YES" },
  { id: "rec-dt-signal", date: "2026-04-09", topic: "developer-tooling", type: "social-intelligence", result: "68% positive votes" },
  { id: "rec-dt-2025-validated", date: "2025-11-20", topic: "developer-tooling", type: "truth-validation", result: "YES validated" },
];

export const HISTORICAL_ACTIONS = [
  {
    id: "compare-signals",
    title: "Compare signals",
    description: "See where community preferences and forecasts aligned or diverged before resolution.",
    illustration: "scale",
    tone: "purple",
    href: ROUTES.COMPARE_SIGNALS,
  },
  {
    id: "verify-record",
    title: "Verify a record",
    description: "Inspect the evidence and check the published batch commitment when available.",
    illustration: "shield",
    tone: "verify",
    href: ROUTES.VERIFY_RECORD,
  },
];

export const HISTORICAL_DATA_CTA = {
  title: "Access historical datasets",
  description:
    "Explore past forecasts, community signals and validated outcomes for deeper research and analysis.",
  ctaLabel: "Explore Data API",
  href: ROUTES.DATA_API,
};
