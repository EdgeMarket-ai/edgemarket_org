import { ROUTES } from "./routes";

export const FORECASTS_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Data API", href: ROUTES.DATA_API },
    { label: "Forecasts" },
  ],
  title: "Forecasts",
  tagline: "Probabilities and conviction for future events, expressed as a likelihood from 0 to 1.",
  // The source art's empty top and bottom margins are trimmed so the gauge fills the hero like the design.
  image: { src: "/images/data-api-forecasts-gauge.webp", width: 1438, height: 980 },
};

/** Headline figures for one sample forecast plus how its probability moved (sample data). */
export const FORECAST_SNAPSHOT = {
  title: "Forecast snapshot",
  yes: { label: "YES", value: "67%" },
  confidence: { label: "Confidence", value: "0.78" },
  trend: [0.42, 0.45, 0.5, 0.49, 0.55, 0.54, 0.61, 0.62, 0.67],
};

/** Sample record for the Example response card. */
export const FORECAST_EXAMPLE_RESPONSE = {
  record_type: "forecast",
  probability_yes: 0.67,
};

export const FORECAST_RESPONSE_FIELDS = [
  {
    name: "record_type",
    description: "String. The type of record, which is always “forecast” for this dataset.",
  },
  {
    name: "probability_yes",
    description: "Number. Forecast probability from 0 to 1 (e.g., 0.67 represents a 67% chance of a “yes” outcome).",
  },
];
