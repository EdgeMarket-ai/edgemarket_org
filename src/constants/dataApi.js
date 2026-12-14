import { ROUTES } from "./routes";

export const DATA_API_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Data API" },
  ],
  title: "Data API",
  tagline: "Structured intelligence for research, analytics and AI.",
  image: { src: "/images/data-api-chip.webp", width: 1715, height: 917 },
};

/** Buttons under the hero copy; both jump to sections further down the page. */
export const DATA_API_HERO_ACTIONS = {
  primary: { label: "Explore datasets", href: "#datasets" },
  secondary: { label: "Request access", href: "#api-access" },
};

/** Dataset cards; `illustration` is drawn (icon-only) in the dataset's tone, `href` is the page showing that data. */
export const DATA_API_DATASETS = {
  title: "Explore datasets",
  items: [
    {
      id: "forecasts",
      title: "Forecasts",
      description: "Probabilities and conviction.",
      illustration: "chart",
      tone: "blue",
      href: ROUTES.DATA_API_FORECASTS,
    },
    {
      id: "validated-outcomes",
      title: "Validated outcomes",
      description: "Results and evidence.",
      illustration: "shield",
      tone: "verify",
      href: ROUTES.DATA_API_VALIDATED_OUTCOMES,
    },
    {
      id: "community-signals",
      title: "Community signals",
      description: "Votes and sentiment.",
      illustration: "users",
      tone: "purple",
      href: ROUTES.SOCIAL_INTELLIGENCE,
    },
    {
      id: "historical-records",
      title: "Historical records",
      description: "Timestamped intelligence.",
      illustration: "clock",
      tone: "gold",
      href: ROUTES.HISTORICAL_INTELLIGENCE,
    },
  ],
};

export const DATA_API_EXAMPLE = {
  title: "Example response",
  badge: {
    label: "Illustrative example",
    hint: "Sample record shape for illustration only; field values are not live data.",
  },
  language: "JSON",
  copyLabel: "Copy JSON",
  copiedLabel: "Copied",
  response: {
    record_type: "validated_outcome",
    outcome: "yes",
  },
};

export const DATA_API_VERIFICATION = {
  title: "Verification",
  description:
    "Verify a record against a published batch commitment when a Merkle proof is available.",
  image: { src: "/images/data-api-fingerprint.svg", width: 240, height: 176 },
};

/** Steps to get API access; `illustration` is drawn in the blue tone. */
export const DATA_API_ACCESS = {
  title: "Get API access",
  steps: [
    {
      id: "dataset",
      title: "Choose a dataset",
      description: "Select from forecasts, validated outcomes or community signals.",
      illustration: "layers",
    },
    {
      id: "request",
      title: "Submit a request",
      description: "Request API access for your use case.",
      illustration: "key",
    },
    {
      id: "licence",
      title: "Review licence terms",
      description: "Confirm the usage licence and data terms before integration.",
      illustration: "file-text",
    },
  ],
};

/** Shared by the dataset pages (Data API › Forecasts, …). */
export const DATA_API_DATASET_PAGE = {
  backLink: { label: "Back to datasets", href: `${ROUTES.DATA_API}#datasets` },
  requestAccess: { label: "Request API access", href: `${ROUTES.DATA_API}#api-access` },
  responseFieldsTitle: "Response fields",
  otherDatasetsTitle: "Explore other datasets",
};
