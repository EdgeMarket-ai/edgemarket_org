/**
 * Static Tailwind class sets per accent tone (kept as full literals so Tailwind can detect them).
 */
export const TONES = {
  blue: {
    text: "text-accentBlue",
    hoverText: "hover:text-accentCyan",
    tile: "border-accentBlue/30 from-accentBlue/30 to-accentBlue/5 text-accentBlue",
    ring: "bg-accentBlue/10 ring-accentBlue/25 text-accentBlue",
    badge: "border-accentBlue/30 bg-accentBlue/10 text-accentBlue",
    orb: "bg-accentBlue/20 text-accentBlue ring-1 ring-accentBlue/30",
  },
  verify: {
    text: "text-badgeVerify",
    hoverText: "hover:text-badgeVerify/80",
    tile: "border-badgeVerify/30 from-badgeVerify/30 to-badgeVerify/5 text-badgeVerify",
    ring: "bg-badgeVerify/10 ring-badgeVerify/25 text-badgeVerify",
    badge: "border-badgeVerify/30 bg-badgeVerify/10 text-badgeVerify",
    orb: "bg-badgeVerify/20 text-badgeVerify ring-1 ring-badgeVerify/30",
  },
  purple: {
    text: "text-accentPurple",
    hoverText: "hover:text-accentPurple/80",
    tile: "border-accentPurple/30 from-accentPurple/30 to-accentPurple/5 text-accentPurple",
    ring: "bg-accentPurple/10 ring-accentPurple/25 text-accentPurple",
    badge: "border-accentPurple/30 bg-accentPurple/10 text-accentPurple",
    orb: "bg-accentPurple/20 text-accentPurple ring-1 ring-accentPurple/30",
  },
  indigo: {
    text: "text-accentIndigo",
    hoverText: "hover:text-accentIndigo/80",
    tile: "border-accentIndigo/30 from-accentIndigo/30 to-accentIndigo/5 text-accentIndigo",
    ring: "bg-accentIndigo/10 ring-accentIndigo/25 text-accentIndigo",
    badge: "border-accentIndigo/30 bg-accentIndigo/10 text-accentIndigo",
    orb: "bg-accentIndigo/20 text-accentIndigo ring-1 ring-accentIndigo/30",
  },
  cyan: {
    text: "text-accentCyan",
    hoverText: "hover:text-accentCyan/80",
    tile: "border-accentCyan/30 from-accentCyan/30 to-accentCyan/5 text-accentCyan",
    ring: "bg-accentCyan/10 ring-accentCyan/25 text-accentCyan",
    badge: "border-accentCyan/30 bg-accentCyan/10 text-accentCyan",
    orb: "bg-accentCyan/20 text-accentCyan ring-1 ring-accentCyan/30",
  },
  danger: {
    text: "text-danger",
    hoverText: "hover:text-danger/80",
    tile: "border-danger/30 from-danger/30 to-danger/5 text-danger",
    ring: "bg-danger/10 ring-danger/25 text-danger",
    badge: "border-danger/30 bg-danger/10 text-danger",
    orb: "bg-danger/20 text-danger ring-1 ring-danger/30",
  },
  orange: {
    text: "text-accentOrange",
    hoverText: "hover:text-accentGold",
    tile: "border-accentOrange/30 from-accentOrange/30 to-accentOrange/5 text-accentOrange",
    ring: "bg-accentOrange/10 ring-accentOrange/25 text-accentOrange",
    badge: "border-accentOrange/30 bg-accentOrange/10 text-accentOrange",
    orb: "bg-accentOrange/20 text-accentOrange ring-1 ring-accentOrange/30",
  },
  muted: {
    text: "text-textSecondary",
    hoverText: "hover:text-textPrimary",
    tile: "border-textSecondary/30 from-textSecondary/30 to-textSecondary/5 text-textSecondary",
    ring: "bg-textSecondary/10 ring-textSecondary/25 text-textSecondary",
    badge: "border-textSecondary/30 bg-textSecondary/10 text-textSecondary",
    orb: "bg-textSecondary/15 text-textSecondary ring-1 ring-textSecondary/25",
  },
};
