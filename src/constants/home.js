import { ROUTES } from "./routes";
import { HiSparkles } from "react-icons/hi2";
import { LuBox, LuLock, LuShieldCheck } from "react-icons/lu";

export const HERO_TRUST_TONE_CLASSES = {
  blue: "text-accentBlue",
  verify: "text-badgeVerify",
  purple: "text-accentPurple",
  orange: "text-accentOrange",
};

export const HERO_TRUST_ICON_MAP = {
  "ai-assisted": HiSparkles,
  "community-validated": LuShieldCheck,
  "cryptographically-verified": LuLock,
  "on-chain": LuBox,
};

export const HERO_CONTENT = {
  eyebrow: "The Permissionless Intelligence Layer for Web3",
  headlinePrimary: ["Human insight.", "AI amplified."],
  headlineAccent: ["Community validated.", "On chain."],
  description:
    "EdgeMarket transforms human insight, AI analysis and community validation into verifiable intelligence you can trust and build on.",
  primaryCta: {
    label: "Explore Platform",
    href: ROUTES.OVERVIEW,
  },
  secondaryCta: {
    label: "How it works",
    href: "#how-it-works",
  },
  globeImage: "/images/hero-globe.png",
  globeAlt: "EdgeMarket global Web3 intelligence network",
};

export const LIVE_PULSE_DATA = {
  title: "Live Intelligence Pulse",
  statusLabel: "Live",
  metrics: [
    {
      id: "active-predictions",
      label: "Active Predictions",
      value: "1,248",
      delta: "12.5%",
    },
    {
      id: "community-conviction",
      label: "Community Conviction",
      value: "78.4%",
      delta: "5.7%",
    },
    {
      id: "validated-outcomes",
      label: "Validated Outcomes",
      value: "2,341",
      delta: "18.2%",
    },
    {
      id: "community-participants",
      label: "Community Participants",
      value: "154K",
      delta: "9.3%",
    },
    {
      id: "active-markets",
      label: "Active Markets",
      value: "98",
      delta: "7.1%",
    },
  ],
};

export const HERO_TRUST_ITEMS = [
  { id: "ai-assisted", label: "AI Assisted", tone: "blue" },
  { id: "community-validated", label: "Community Validated", tone: "verify" },
  {
    id: "cryptographically-verified",
    label: "Cryptographically Verified",
    tone: "purple",
  },
  { id: "on-chain", label: "On Chain", tone: "orange" },
];

export const POWER_FEATURES = {
  eyebrow: "Intelligence that powers Web3",
  items: [
    {
      id: "decisions",
      title: "Make better decisions",
      description:
        "Access real-time intelligence to reduce uncertainty and identify opportunities.",
      tone: "blue",
    },
    {
      id: "verify",
      title: "Verify what matters",
      description:
        "Community validators and on-chain verification ensure truth, transparency and trust.",
      tone: "verify",
    },
    {
      id: "crowd",
      title: "Understand the crowd",
      description:
        "See what people think, want and support across Web3 and beyond.",
      tone: "purple",
    },
    {
      id: "ai",
      title: "AI-powered insights",
      description:
        "Advanced AI turns massive signals into clear, actionable intelligence.",
      tone: "indigo",
    },
    {
      id: "build",
      title: "Build with confidence",
      description:
        "Use our APIs and datasets to build products backed by trusted intelligence.",
      tone: "orange",
    },
  ],
};

export const PILLARS = {
  eyebrow: "Our Foundation",
  title: "Three pillars of intelligence",
  items: [
    {
      id: "prediction",
      title: "Prediction Intelligence",
      description:
        "Markets capture expectations about future events. Probabilities and conviction reveal how expectations evolve.",
      ctaLabel: "Explore predictions",
      href: ROUTES.PREDICTION_INTELLIGENCE,
      tone: "blue",
    },
    {
      id: "truth",
      title: "Truth Validation",
      description:
        "Evidence is submitted and reviewed by the community. Outcomes are validated, transparent and tamper-proof.",
      ctaLabel: "View validated outcomes",
      href: ROUTES.TRUTH_VALIDATION,
      tone: "verify",
    },
    {
      id: "social",
      title: "Social Intelligence",
      description:
        "Community questions capture preferences, priorities and demand. Signals show what people want and support.",
      ctaLabel: "Explore social signals",
      href: ROUTES.SOCIAL_INTELLIGENCE,
      tone: "purple",
    },
  ],
};

export const ECOSYSTEM = {
  eyebrow: "Our Ecosystem",
  title: "Intelligence in action",
  description:
    "Products and rewards that turn intelligence into real-world impact across Web3.",
  ctaLabel: "Explore the ecosystem",
  href: ROUTES.ECOSYSTEM,
  products: [
    {
      id: "gatepredict",
      title: "GatePredict",
      tag: "Prediction Markets",
      description:
        "The leading prediction market application powered by EdgeMarket intelligence.",
      ctaLabel: "Explore GatePredict",
      href: ROUTES.GATE_PREDICT,
      tone: "blue",
    },
    {
      id: "signal",
      title: "$SIGNAL",
      tag: "Rewards & Reputation",
      description:
        "Rewards for contributing intelligence, validating outcomes and building reputation.",
      ctaLabel: "Explore $SIGNAL",
      href: ROUTES.SIGNAL,
      tone: "purple",
    },
  ],
};

export const VERIFIABLE_STRIP = {
  title: "Verifiable. Transparent. Trustless.",
  description:
    "Every intelligence record is cryptographically verified and anchored on-chain, creating a permanent, tamper-proof source of truth.",
  stats: [
    { id: "on-chain", value: "100%", label: "On-chain verification", labelMobile: ["On-chain", "verification"] },
    { id: "authority", value: "0", label: "Central authority", labelMobile: ["Central", "authority"] },
    { id: "open", value: "∞", label: "Open for everyone", icon: "infinity", labelMobile: ["Open for", "everyone"] },
  ],
};

export const PARTNER_CTA = {
  title: "Build the future with verifiable intelligence",
  description:
    "Join a growing ecosystem of investors, builders, researchers and institutions using EdgeMarket intelligence to create real-world impact.",
  ctaLabel: "Partner with EdgeMarket",
  href: ROUTES.PARTNER,
};
