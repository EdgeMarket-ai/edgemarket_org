import { LuLayers } from "react-icons/lu";
import { HISTORICAL_FEATURED_TOPIC, HISTORICAL_TIMELINES, TIMELINE_COPY } from "./historicalIntelligence";
import { ROUTES } from "./routes";

export const VERIFY_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Historical Intelligence", href: ROUTES.HISTORICAL_INTELLIGENCE },
    { label: "Verify a Record" },
  ],
  title: "Verify a Record",
  tagline: "Check whether a historical intelligence record is included in a published commitment.",
  // The art is wider and sits closer to the copy than other heroes: 40% of the row from md (where the copy
  // still has room for the title on one line), growing with the screen up to a cap.
  imageFrom: "md",
  imageClassName: "md:w-2/5 md:max-w-lg 2xl:max-w-xl",
};

/** Short name of the evidence each topic's outcome was checked against. */
const EVIDENCE_BY_TOPIC = {
  "modular-infrastructure": "Release notes",
  "protocol-upgrades": "Activation delay notice",
  "developer-tooling": "Changelog",
};

/**
 * Records that can be verified: each topic's validated outcome (title, date and result come from its
 * timeline, so this page always matches Historical Intelligence). Featured topic first.
 */
export const VERIFY_RECORDS = Object.entries(HISTORICAL_TIMELINES)
  .sort(([a], [b]) => Number(b === HISTORICAL_FEATURED_TOPIC) - Number(a === HISTORICAL_FEATURED_TOPIC))
  .map(([topic, timeline]) => {
    const outcome = timeline.steps.find((step) => step.kind === "outcome");
    return {
      id: topic,
      title: timeline.title,
      date: outcome.date,
      outcome: outcome.value,
      evidence: EVIDENCE_BY_TOPIC[topic],
    };
  });

export const VERIFY_PICKER = {
  title: "Select a record to verify",
  ariaLabel: "Record to verify",
  icon: LuLayers,
};

export const VERIFY_SUMMARY = {
  eyebrow: "Record summary",
  subtitle: TIMELINE_COPY.subtitle,
  outcome: { label: "Recorded outcome", suffix: "validated", illustration: "shield", tone: "verify" },
  evidence: { label: "Evidence reviewed", illustration: "file-text", tone: "blue" },
};

/**
 * Cryptographic proof section. The sample records carry no published commitment or Merkle proof yet,
 * so every record shows the "unavailable" state.
 */
export const VERIFY_PROOF = {
  eyebrow: "Cryptographic verification",
  title: "Proof unavailable",
  description: "A cryptographic proof is not available for this record.",
  illustration: { name: "lock", tone: "purple" },
  /** `illustration` is drawn in the blue tone. */
  parts: [
    { id: "batch-commitment", label: "Batch commitment", illustration: "layers" },
    { id: "merkle-proof", label: "Merkle proof", illustration: "network" },
  ],
  missingLabel: "Not provided",
  note: "A published commitment and a matching Merkle proof are needed to check record inclusion. The commitment (a cryptographic digest of a batch of records) anchors the dataset, and the Merkle proof demonstrates that this specific record is part of that batch.",
};

export const VERIFY_DATA_CTA = {
  title: "Access published commitments",
  description: "Explore batch commitments and related metadata for this dataset.",
  ctaLabel: "Explore Data API",
  href: ROUTES.DATA_API,
};
