import {
  LuCircleDot,
  LuFileSearch,
  LuLayers,
  LuLink,
  LuMountain,
  LuOrbit,
  LuShieldCheck,
  LuSparkle,
  LuTriangle,
} from "react-icons/lu";
import { ROUTES } from "./routes";

export const RANKINGS_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Intelligence Rankings" },
  ],
  title: "Intelligence Rankings",
  tagline: "Compare forecasting accuracy, validation quality and community contributions.",
  image: { src: "/images/intelligence-podium.png", width: 1660, height: 866 },
};

/** Pill under the hero copy: every figure on this page is sample data until the API is connected. */
export const RANKINGS_DATA_BADGE = "Illustrative data";

/** Stat id → illustration (drawn in the stat's tone). */
export const RANKINGS_STAT_ILLUSTRATIONS = {
  "ranked-contributors": "users",
  "resolved-predictions": "badge-check",
  "median-accuracy": "target",
  "median-brier": "layers",
};

export const RANKINGS_STATS = [
  { id: "ranked-contributors", label: "Ranked contributors", value: "1,284", tone: "blue" },
  { id: "resolved-predictions", label: "Resolved predictions", value: "4,860", tone: "verify" },
  { id: "median-accuracy", label: "Median accuracy", value: "64%", tone: "purple" },
  { id: "median-brier", label: "Median Brier score", value: "0.21", tone: "cyan" },
];

export const RANKING_TABS = [
  { id: "forecasters", label: "Forecasters" },
  { id: "validators", label: "Validators" },
  { id: "community", label: "Community contributors" },
];

export const RANKING_CATEGORIES = [
  { value: "all", label: "All categories" },
  { value: "crypto", label: "Crypto" },
  { value: "defi", label: "DeFi" },
  { value: "ai-data", label: "AI & Data" },
  { value: "technology", label: "Technology" },
  { value: "macro", label: "Macro" },
];

/**
 * Time windows for the leaderboards. The sample rows below hold 30-day figures; until the API is wired in,
 * `volumeFactor` scales the count columns (resolved / reviews / approved) for the other windows.
 */
export const RANKING_PERIODS = [
  { value: "7d", label: "Last 7 days", volumeFactor: 0.25 },
  { value: "30d", label: "Last 30 days", volumeFactor: 1 },
  { value: "90d", label: "Last 90 days", volumeFactor: 2.8 },
  { value: "12m", label: "Last 12 months", volumeFactor: 10.4 },
  { value: "all", label: "All time", volumeFactor: 16.2 },
];

export const DEFAULT_RANKING_PERIOD = "30d";

/** Organisations that appear on the leaderboards: display name plus the mark shown in their avatar tile. */
export const RANKING_ENTITIES = {
  "atlas-research": { name: "AtlasResearch", icon: LuTriangle, tone: "blue" },
  "signal-works": { name: "SignalWorks", icon: LuOrbit, tone: "purple" },
  meridian: { name: "Meridian", icon: LuCircleDot, tone: "cyan" },
  northstar: { name: "Northstar", icon: LuSparkle, tone: "indigo" },
  "verity-labs": { name: "Verity Labs", icon: LuLayers, tone: "verify" },
  "open-forecast": { name: "OpenForecast", icon: LuLink, tone: "blue" },
  "clear-proof": { name: "ClearProof", icon: LuShieldCheck, tone: "cyan" },
  "atlas-review": { name: "AtlasReview", icon: LuMountain, tone: "blue" },
  "evidence-works": { name: "EvidenceWorks", icon: LuFileSearch, tone: "orange" },
};

/**
 * One leaderboard per tab.
 * columns: metric columns between the name and the rank change.
 *   format "count" (scaled by the selected period), "percent", "decimal", "score" (boxed %) or "text".
 *   `min` on a count column is the eligibility threshold quoted in the info card; rows below it for the
 *   selected period are left off the board.
 * rows: `rankChange` is places moved since the previous period (0 = no change);
 *       `categories` drive the category filter.
 * info: the two explainer cards under the table (`illustration` drawn in the card's tone). A point is a
 *       string, or { label, tab, text } where the label switches to that tab.
 */
export const RANKING_BOARDS = {
  forecasters: {
    caption: "Forecaster rankings",
    entityHeader: "Contributor",
    searchPlaceholder: "Search contributors",
    emptyLabel: "No forecasters match your filters.",
    columns: [
      { key: "resolved", header: "Resolved", format: "count", min: 20 },
      { key: "accuracy", header: "Accuracy", format: "percent" },
      { key: "brier", header: "Brier score", format: "decimal" },
    ],
    rows: [
      { id: "fc-atlas-research", entity: "atlas-research", rank: 1, resolved: 184, accuracy: 81, brier: 0.12, rankChange: 2, categories: ["crypto", "macro"] },
      { id: "fc-signal-works", entity: "signal-works", rank: 2, resolved: 162, accuracy: 79, brier: 0.14, rankChange: 0, categories: ["crypto", "ai-data"] },
      { id: "fc-meridian", entity: "meridian", rank: 3, resolved: 147, accuracy: 77, brier: 0.15, rankChange: 1, categories: ["defi", "macro"] },
      { id: "fc-northstar", entity: "northstar", rank: 4, resolved: 131, accuracy: 75, brier: 0.17, rankChange: -1, categories: ["technology", "ai-data"] },
      { id: "fc-verity-labs", entity: "verity-labs", rank: 5, resolved: 118, accuracy: 73, brier: 0.18, rankChange: 3, categories: ["defi", "crypto"] },
      { id: "fc-open-forecast", entity: "open-forecast", rank: 6, resolved: 106, accuracy: 71, brier: 0.19, rankChange: 0, categories: ["technology", "macro"] },
    ],
    info: [
      {
        id: "how-rankings-work",
        title: "How rankings work",
        illustration: "info",
        tone: "blue",
        points: [
          "Ranked by Brier score. Lower is better.",
          "Minimum 20 resolved predictions in the selected period.",
        ],
      },
      {
        id: "other-ranking-views",
        title: "Other ranking views",
        illustration: "layers",
        tone: "blue",
        points: [
          { label: "Validators", tab: "validators", text: "Evidence quality and review consistency." },
          { label: "Community contributors", tab: "community", text: "Approved submissions and participation." },
        ],
      },
    ],
  },
  validators: {
    caption: "Validator rankings",
    entityHeader: "Validator",
    searchPlaceholder: "Search validators",
    emptyLabel: "No validators match your filters.",
    columns: [
      { key: "reviews", header: "Reviews", format: "count", min: 20 },
      { key: "evidenceQuality", header: "Evidence quality", format: "score" },
      { key: "consistency", header: "Consistency", format: "score" },
    ],
    rows: [
      { id: "vl-verity-labs", entity: "verity-labs", rank: 1, reviews: 96, evidenceQuality: 98, consistency: 97, rankChange: 2, categories: ["crypto", "defi"] },
      { id: "vl-clear-proof", entity: "clear-proof", rank: 2, reviews: 84, evidenceQuality: 96, consistency: 96, rankChange: 0, categories: ["macro", "technology"] },
      { id: "vl-atlas-review", entity: "atlas-review", rank: 3, reviews: 77, evidenceQuality: 95, consistency: 94, rankChange: 1, categories: ["crypto", "ai-data"] },
      { id: "vl-meridian", entity: "meridian", rank: 4, reviews: 68, evidenceQuality: 92, consistency: 96, rankChange: -1, categories: ["defi", "macro"] },
      { id: "vl-evidence-works", entity: "evidence-works", rank: 5, reviews: 63, evidenceQuality: 90, consistency: 93, rankChange: 2, categories: ["ai-data", "technology"] },
      { id: "vl-northstar", entity: "northstar", rank: 6, reviews: 56, evidenceQuality: 89, consistency: 92, rankChange: 0, categories: ["technology", "crypto"] },
    ],
    info: [
      {
        id: "how-validator-rankings-work",
        title: "How validator rankings work",
        illustration: "settings",
        tone: "purple",
        points: [
          "Ranked by evidence quality, with review consistency as a tiebreaker.",
          "Minimum 20 completed reviews in the selected period.",
        ],
      },
      {
        id: "what-the-scores-mean",
        title: "What the scores mean",
        illustration: "info",
        tone: "verify",
        points: [
          "Evidence quality reflects the relevance and reliability of cited sources.",
          "Review consistency measures adherence to the review rubric.",
        ],
      },
    ],
  },
  community: {
    caption: "Community contributor rankings",
    entityHeader: "Contributor",
    searchPlaceholder: "Search contributors",
    emptyLabel: "No contributors match your filters.",
    columns: [
      { key: "approved", header: "Approved", format: "count" },
      { key: "approvalRate", header: "Approval rate", format: "score" },
      { key: "topCategory", header: "Top category", format: "text" },
    ],
    rows: [
      { id: "cc-signal-works", entity: "signal-works", rank: 1, approved: 84, approvalRate: 96, topCategory: "Social signals", rankChange: 2, categories: ["crypto", "ai-data"] },
      { id: "cc-meridian", entity: "meridian", rank: 2, approved: 72, approvalRate: 94, topCategory: "Reviews", rankChange: 0, categories: ["defi", "macro"] },
      { id: "cc-northstar", entity: "northstar", rank: 3, approved: 65, approvalRate: 93, topCategory: "Market creation", rankChange: 1, categories: ["technology", "crypto"] },
      { id: "cc-open-forecast", entity: "open-forecast", rank: 4, approved: 58, approvalRate: 91, topCategory: "Predictions", rankChange: -1, categories: ["macro", "technology"] },
      { id: "cc-verity-labs", entity: "verity-labs", rank: 5, approved: 52, approvalRate: 90, topCategory: "Reviews", rankChange: 2, categories: ["defi", "ai-data"] },
      { id: "cc-atlas-research", entity: "atlas-research", rank: 6, approved: 46, approvalRate: 88, topCategory: "Predictions", rankChange: 0, categories: ["crypto", "macro"] },
    ],
    info: [
      {
        id: "how-contributors-are-ranked",
        title: "How contributors are ranked",
        illustration: "settings",
        tone: "purple",
        points: [
          "Ranked by approved submissions in the selected period.",
          "Approval rate breaks ties.",
        ],
      },
      {
        id: "what-counts",
        title: "What counts",
        illustration: "info",
        tone: "verify",
        points: [
          "Approved predictions, reviews, social signals and permissionless market submissions.",
        ],
      },
    ],
  },
};

export const RANKING_TABLE_LABELS = {
  rank: "Rank",
  rankChange: "Rank change",
  noChange: "No change",
};

export const RANKINGS_CTA = {
  title: "Explore historical performance",
  ctaLabel: "Historical Intelligence",
  href: ROUTES.HISTORICAL_INTELLIGENCE,
};
