import { ROUTES } from "./routes";

export const BRAND_CONFIG = {
  name: "EdgeMarket",
  domain: "EDGEMARKET.AI",
  shortMark: "EM",
  tagline: "The permissionless intelligence layer for Web3.",
};

export const SIDEBAR_NAV_ITEMS = [
  { id: "home", label: "Home", href: ROUTES.HOME, badge: null },
  { id: "overview", label: "Intelligence Overview", href: ROUTES.OVERVIEW, badge: "New" },
  {
    id: "prediction-intelligence",
    label: "Prediction Intelligence",
    href: ROUTES.PREDICTION_INTELLIGENCE,
    badge: null,
  },
  {
    id: "truth-validation",
    label: "Truth Validation",
    href: ROUTES.TRUTH_VALIDATION,
    badge: null,
  },
  {
    id: "social-intelligence",
    label: "Social Intelligence",
    href: ROUTES.SOCIAL_INTELLIGENCE,
    badge: null,
  },
  {
    id: "trending-markets",
    label: "Trending Markets",
    href: ROUTES.TRENDING_MARKETS,
    badge: null,
  },
  {
    id: "global-sentiment",
    label: "Global Sentiment",
    href: ROUTES.GLOBAL_SENTIMENT,
    badge: null,
  },
  {
    id: "intelligence-rankings",
    label: "Intelligence Rankings",
    href: ROUTES.INTELLIGENCE_RANKINGS,
    badge: null,
  },
  {
    id: "ai-insights",
    label: "AI Insights",
    href: ROUTES.AI_INSIGHTS,
    badge: null,
  },
  {
    id: "historical-intelligence",
    label: "Historical Intelligence",
    href: ROUTES.HISTORICAL_INTELLIGENCE,
    badge: null,
  },
  { id: "data-api", label: "Data API", href: ROUTES.DATA_API, badge: null },
];

export const SIDEBAR_API_CARD = {
  title: "EdgeMarket API",
  description:
    "Access powerful intelligence datasets and integrate real-time Web3 insights.",
  ctaLabel: "Explore API",
  href: ROUTES.DATA_API,
};

export const SIDEBAR_NEWSLETTER = {
  title: "Stay in the loop",
  description: "Get the latest insights, research and platform updates.",
  placeholder: "Enter your email",
  successMessage: "Subscribed to EdgeMarket updates.",
};

export const SOCIAL_LINKS = [
  { id: "discord", label: "Discord", shortLabel: "DC", href: "#discord" },
  { id: "telegram", label: "Telegram", shortLabel: "TG", href: "#telegram" },
  { id: "x", label: "X", shortLabel: "X", href: "#x" },
  { id: "linkedin", label: "LinkedIn", shortLabel: "in", href: "#linkedin" },
];

export const HEADER_NAV_ITEMS = [
  {
    id: "platform",
    label: "Platform",
    items: [
      { label: "Intelligence Overview", href: ROUTES.OVERVIEW },
      { label: "Prediction Intelligence", href: ROUTES.PREDICTION_INTELLIGENCE },
      { label: "Truth Validation", href: ROUTES.TRUTH_VALIDATION },
      { label: "Social Intelligence", href: ROUTES.SOCIAL_INTELLIGENCE },
      { label: "Data API", href: ROUTES.DATA_API },
    ],
  },
  {
    id: "ecosystem",
    label: "Ecosystem",
    items: [
      { label: "Explore Ecosystem", href: ROUTES.ECOSYSTEM },
      { label: "GatePredict", href: ROUTES.GATE_PREDICT },
      { label: "$SIGNAL", href: ROUTES.SIGNAL },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      { label: "Documentation", href: "#documentation" },
      { label: "Whitepaper", href: "#whitepaper" },
      { label: "Blog", href: "#blog" },
      { label: "Help Center", href: "#help-center" },
    ],
  },
  {
    id: "company",
    label: "Company",
    items: [
      { label: "About Us", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Leadership", href: "#leadership" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
];

export const HEADER_CTA = {
  label: "Partner with us",
  href: ROUTES.PARTNER,
};

export const FOOTER_COLUMNS = [
  {
    id: "platform",
    title: "Platform",
    links: [
      { label: "Technology", href: "#technology" },
      { label: "Infrastructure", href: "#infrastructure" },
      { label: "Research", href: "#research" },
      { label: "Ecosystem", href: ROUTES.ECOSYSTEM },
      { label: "Token & Economics", href: "#token-economics" },
    ],
  },
  {
    id: "ecosystem",
    title: "Ecosystem",
    links: [
      { label: "GatePredict", href: ROUTES.GATE_PREDICT },
      { label: "$SIGNAL", href: ROUTES.SIGNAL },
      { label: "Developers", href: "#developers" },
      { label: "Integrations", href: "#integrations" },
      { label: "API", href: ROUTES.DATA_API },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    links: [
      { label: "Documentation", href: "#documentation" },
      { label: "Whitepaper", href: "#whitepaper" },
      { label: "Blog", href: "#blog" },
      { label: "News & Insights", href: "#news" },
      { label: "Help Center", href: "#help-center" },
    ],
  },
  {
    id: "company",
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Leadership", href: "#leadership" },
      { label: "Legal & Compliance", href: "#legal" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
];

export const FOOTER_NEWSLETTER = {
  title: "Stay updated",
  description: "Subscribe for the latest insights, research and ecosystem news.",
  placeholder: "Enter your email",
  successMessage: "Thanks for subscribing.",
};

export const FOOTER_COPYRIGHT = "© 2024 EdgeMarket. All rights reserved.";

/** Route path → human label, built from the sidebar, header menus and CTA (used by the coming-soon page). */
export const PAGE_LABELS = Object.fromEntries(
  [...SIDEBAR_NAV_ITEMS, ...HEADER_NAV_ITEMS.flatMap((group) => group.items), HEADER_CTA]
    .filter((item) => item.href.startsWith("/"))
    .map((item) => [item.href, item.label]),
);
