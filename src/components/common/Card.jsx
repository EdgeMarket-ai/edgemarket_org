const VARIANT_CLASSES = {
  default:
    "rounded-xl border border-borderPrimary bg-bgSecondary/70",
  featured:
    "rounded-xl border border-borderPrimary bg-bgSecondary/70",
  glass:
    "rounded-2xl border border-borderInput bg-bgGlass shadow-2xl backdrop-blur-2xl p-5 sm:p-6",
  neon: "edge-neon-card rounded-2xl",
};

/** Hover treatment per variant (neon cards brighten their glow instead of swapping the border colour). */
const HOVER_CLASSES = {
  neon: "edge-neon-card-hover",
};

const SIZE_CLASSES = {
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

/**
 * Reusable card primitive supporting variants, sizes, and optional styling.
 *
 * `neon`: tinted glass with a glowing edge in the card's `tone`
 * ("blue" | "cyan" | "verify" | "purple" | "indigo" | "orange" | "gold"; default blue).
 */
export default function Card({
  children,
  variant = "default",
  size = "md",
  tone,
  className = "",
  hover = true,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;
  const paddingClass = variant === "glass" ? "" : (SIZE_CLASSES[size] || SIZE_CLASSES.md);
  const hoverClass = hover ? HOVER_CLASSES[variant] || "transition-colors hover:border-borderInput" : "";

  const classes = [
    variantClass,
    paddingClass,
    hoverClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes} data-tone={variant === "neon" ? tone || "blue" : undefined} {...props}>
      {children}
    </article>
  );
}
