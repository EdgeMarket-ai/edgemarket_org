import { LuLayers, LuShieldCheck, LuUsers } from "react-icons/lu";
import { HISTORICAL_FEATURED_TOPIC, HISTORICAL_TIMELINES } from "./historicalIntelligence";
import { ROUTES } from "./routes";

export const COMPARE_HERO = {
  breadcrumbs: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Historical Intelligence", href: ROUTES.HISTORICAL_INTELLIGENCE },
    { label: "Compare Signals" },
  ],
  title: "Compare Signals",
  tagline: "Compare forecast probability, community sentiment, and validated outcomes for the same historical topic.",
  image: { src: "/images/compare-signals-scale.png", width: 1388, height: 1084 },
  // The scale is nearly square, so it gets taller boxes than the default (same widths, so the copy keeps its
  // width). Heights stop at the text block's height so the hero doesn't grow.
  imageClassName: "w-52 h-40 md:w-64 md:h-50 xl:w-80 xl:h-55 2xl:w-96 2xl:h-55",
  imageSizes: "(min-width: 1536px) 384px, (min-width: 1280px) 320px, (min-width: 768px) 256px, 208px",
};

/**
 * The three signals being compared. `kind` matches the step kinds in HISTORICAL_TIMELINES, so each
 * topic's timeline supplies the readings (evidence steps are left out of the comparison).
 * `illustration` heads the summary card; the small `icon` labels the table rows.
 */
export const COMPARE_SIGNAL_KINDS = {
  forecast: {
    title: "Forecast probability",
    description: "Model-estimated chance of the outcome.",
    recordLabel: "Forecast (probability)",
    icon: LuLayers,
    illustration: "layers",
    tone: "blue",
  },
  signal: {
    title: "Community sentiment",
    description: "Share of community votes in favor of the outcome.",
    recordLabel: "Community sentiment",
    icon: LuUsers,
    illustration: "users",
    tone: "purple",
  },
  outcome: {
    title: "Validated outcome",
    description: "The actual, post-event result.",
    recordLabel: "Validated outcome",
    icon: LuShieldCheck,
    illustration: "shield",
    tone: "verify",
  },
};

export const COMPARE_SUMMARY_COPY = {
  eyebrow: "Historical Intelligence",
  subtitle: "A side-by-side comparison of key signals and the validated outcome.",
};

export const COMPARE_TABLE = {
  title: "Dated comparison",
  caption: "Dated comparison of signals",
  columns: {
    date: "Date",
    topic: "Topic",
    signal: "Signal type",
    result: "Result",
  },
};

export const COMPARE_NOTE = {
  title: "Note: Forecast probability and positive vote share measure different things.",
  body: "Forecast probability is a model-estimated chance that the outcome will occur, while positive vote share is the percentage of community votes in favor of the outcome.",
};

export const COMPARE_VERIFY_CTA = {
  title: "Verify a record",
  description: "Inspect the evidence and check the published batch commitment for any entry in this comparison.",
  ctaLabel: "Verify a record",
  href: ROUTES.VERIFY_RECORD,
};

/** Topic shown when the URL has no (or an unknown) `?topic=`. */
export function resolveCompareTopic(topic) {
  return HISTORICAL_TIMELINES[topic] ? topic : HISTORICAL_FEATURED_TOPIC;
}
