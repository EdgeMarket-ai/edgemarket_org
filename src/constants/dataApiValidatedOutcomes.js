import { ROUTES } from "./routes";

export const VALIDATED_OUTCOMES_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Data API", href: ROUTES.DATA_API },
    { label: "Validated Outcomes" },
  ],
  title: "Validated Outcomes",
  tagline: "Definitive, verified results for resolved events, with supporting evidence when available.",
  // The source art's empty top and bottom margins are trimmed so the shield fills the hero like the design.
  image: { src: "/images/data-api-validated-shield.webp", width: 1572, height: 940 },
};

export const VALIDATED_OUTCOMES_OVERVIEW = {
  title: "Dataset overview",
  description:
    "Authoritative outcomes for previously tracked events. Each record provides the resolved result and, when available, corresponding verification evidence.",
};

/** `illustration` names are drawn icon-only in the blue tone. */
export const VALIDATED_OUTCOMES_EVIDENCE = {
  title: "Evidence and verification",
  description:
    "Each outcome can include a batch commitment, with a Merkle proof when available, enabling independent verification of the result.",
  illustration: "layers",
  items: [
    {
      id: "batch-commitments",
      title: "Batch commitments",
      description: "A cryptographic commitment to a set of outcomes.",
      illustration: "cube",
    },
    {
      id: "merkle-proofs",
      title: "Merkle proofs (when available)",
      description: "A concise proof that the outcome is included in the committed batch.",
      illustration: "network",
    },
  ],
};

/** Sample record for the Example response card, and the art beside it. */
export const VALIDATED_OUTCOMES_EXAMPLE_RESPONSE = {
  record_type: "validated_outcome",
  outcome: "yes",
};

export const VALIDATED_OUTCOMES_EXAMPLE_ART = { src: "/images/data-api-validated-docs.svg", width: 260, height: 200 };

export const VALIDATED_OUTCOMES_FIELDS_HEADER = { field: "Field", description: "Description" };

export const VALIDATED_OUTCOMES_RESPONSE_FIELDS = [
  {
    name: "record_type",
    description: "The type of record. For this dataset, the value is always “validated_outcome”.",
  },
  {
    name: "outcome",
    description: "Resolved result for the event (e.g., “yes” or “no”).",
  },
];
