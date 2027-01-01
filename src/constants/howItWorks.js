import { ROUTES } from "./routes";

export const HOW_IT_WORKS_HERO = {
  eyebrow: "HOW IT WORKS",
  title: "How EdgeMarket Works",
  subtitle:
    "A simple, verifiable process that turns human insight into trusted, on-chain intelligence for a more open and informed world.",
  image: {
    src: "/images/how-it-works-hero.jpg",
    width: 1200,
    height: 800,
  },
  features: [
    { label: "Human Powered", icon: "zap", color: "#22d3ee" },
    { label: "AI Amplified", icon: "cpu", color: "#a855f7" },
    { label: "Community Validated", icon: "shieldCheck", color: "#10b981" },
    { label: "On Chain", icon: "link", color: "#818cf8" },
  ],
};

export const BIG_PICTURE = {
  title: "The Big Picture",
  subtitle:
    "EdgeMarket combines predictions, validation and social intelligence into a unified, verifiable intelligence layer for Web3, AI and real-world decision making.",
  nodes: [
    {
      id: "community",
      title: "Global Community",
      subtitle: "(People, Ideas, Insights)",
      icon: "users",
      tone: "cyan",
      color: "#22d3ee",
    },
    {
      id: "layer",
      title: "EdgeMarket",
      subtitle: "Intelligence Layer",
      footer: "Capture  •  Analyse  •  Validate  •  Verify",
      icon: "brain",
      tone: "blue",
      color: "#3b82f6",
      featured: true,
    },
    {
      id: "trusted",
      title: "Trusted Intelligence",
      subtitle: "(Data, Signals, Outcomes)",
      footer: "for Web3, AI & Real-World Use",
      icon: "layers",
      tone: "gold",
      color: "#f59e0b",
    },
  ],
};

export const STEP_BY_STEP = {
  title: "How It Works – Step by Step",
  steps: [
    {
      title: "1. Create",
      description: "Markets, questions or topics are created by the community.",
      icon: "squarePen",
      tone: "blue",
      color: "#3b82f6",
    },
    {
      title: "2. Participate",
      description: "People contribute predictions, votes and evidence.",
      icon: "users",
      tone: "purple",
      color: "#a855f7",
    },
    {
      title: "3. Analyse",
      description: "AI and analytics surface insights, trends and conviction.",
      icon: "cpu",
      tone: "cyan",
      color: "#22d3ee",
    },
    {
      title: "4. Validate",
      description: "The community reviews evidence and validates outcomes.",
      icon: "shieldCheck",
      tone: "verify",
      color: "#10b981",
    },
    {
      title: "5. Verify & Deliver",
      description: "Results are anchored on chain and made available as trusted intelligence data.",
      icon: "database",
      tone: "gold",
      color: "#f59e0b",
    },
  ],
};

export const INTELLIGENCE_STREAMS = {
  title: "The Three Intelligence Streams",
  items: [
    {
      title: "Prediction Intelligence",
      description:
        "Captures what people think will happen. Probabilities and conviction show how expectations evolve.",
      href: ROUTES.PREDICTION_INTELLIGENCE,
      icon: "brain",
      tone: "blue",
      color: "#38bdf8",
    },
    {
      title: "Truth Validation",
      description:
        "Turns real-world events into verified outcomes. Evidence is reviewed by the community and anchored on chain.",
      href: ROUTES.TRUTH_VALIDATION,
      icon: "shieldCheck",
      tone: "verify",
      color: "#10b981",
    },
    {
      title: "Social Intelligence",
      description:
        "Captures what people want and support. Community questions reveal preferences, priorities and demand.",
      href: ROUTES.SOCIAL_INTELLIGENCE,
      icon: "users",
      tone: "purple",
      color: "#a855f7",
    },
  ],
};

export const EXAMPLE_FLOW = {
  title: "From Question to Verified Intelligence",
  badge: "Example",
  steps: [
    {
      label: "Question",
      value: "Will global inflation fall below 3% in 2027?",
      icon: "globe",
      tone: "blue",
      color: "#38bdf8",
      hasBadge: true,
    },
    {
      label: "Community Input",
      highlight: "8,420",
      subtext: "Predictions & Votes",
      icon: "users",
      tone: "purple",
      color: "#a855f7",
    },
    {
      label: "Analysis",
      highlight: "72.6%",
      subtext: "Community Conviction",
      icon: "bars",
      tone: "cyan",
      color: "#22d3ee",
    },
    {
      label: "Validation",
      highlight: "Verified Outcome",
      subtext: "(Evidence Reviewed)",
      icon: "shieldCheck",
      tone: "verify",
      color: "#10b981",
      highlightTone: "verify",
    },
    {
      label: "On-Chain Record",
      highlight: "Stored & Verifiable",
      subtext: "(Permanent Record)",
      icon: "link",
      tone: "cyan",
      color: "#38bdf8",
      verifiedDot: true,
    },
  ],
};

export const TRUST_TRANSPARENCY = {
  title: "Trust, Verification & Transparency",
  items: [
    {
      title: "On-Chain Verification",
      description: "Results are cryptographically anchored and tamper-proof.",
      icon: "link",
      color: "#22d3ee",
    },
    {
      title: "Community Governance",
      description: "A global community validates outcomes and maintains trust.",
      icon: "users",
      color: "#38bdf8",
    },
    {
      title: "Transparent Data",
      description: "Clear, auditable records and open methodology.",
      icon: "layers",
      color: "#a855f7",
    },
    {
      title: "No Central Authority",
      description: "A decentralised, open intelligence network.",
      icon: "shieldCheck",
      color: "#38bdf8",
    },
  ],
};

export const RESULT_BANNER = {
  title: "The Result",
  description:
    "Verified, real-time and historical intelligence that people, products and AI systems can rely on — delivered through powerful datasets and APIs.",
  items: [
    {
      title: "Better Decisions",
      subtitle: "For people and institutions",
      icon: "rocket",
      color: "#38bdf8",
    },
    {
      title: "Actionable Data",
      subtitle: "For products and AI",
      icon: "bars",
      color: "#22d3ee",
    },
    {
      title: "Open & Global",
      subtitle: "For everyone, everywhere",
      icon: "infinity",
      color: "#c084fc",
    },
  ],
};
