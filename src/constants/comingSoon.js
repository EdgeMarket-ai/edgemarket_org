import { ROUTES } from "./routes";

export const COMING_SOON = {
  /** Large faded backdrop text. */
  ghostCode: "404",
  /** Eyebrow when the page is a known (planned) route, the label is the page name instead. */
  unknownEyebrow: "Page not found",
  titlePrimary: "This page is",
  titleAccent: "coming soon.",
  knownDescription:
    "We're putting the finishing touches on this part of EdgeMarket. Check back soon.",
  unknownDescription:
    "We couldn't find that page. It may have moved, or it's still on our roadmap.",
  primaryCta: { label: "Back to Home", href: ROUTES.HOME },
  secondaryCta: { label: "Explore Overview", href: ROUTES.OVERVIEW },
  metaTitle: "Coming soon | EdgeMarket",
};
