const VARIANT_CLASSES = {
  default:
    "rounded-xl border border-borderPrimary bg-bgSecondary/70",
  featured:
    "rounded-xl border border-borderPrimary bg-bgSecondary/70",
  glass:
    "rounded-2xl border border-borderInput bg-bgGlass shadow-2xl backdrop-blur-2xl p-5 sm:p-6",
};

const SIZE_CLASSES = {
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

/**
 * Reusable card primitive supporting variants, sizes, and optional styling.
 */
export default function Card({
  children,
  variant = "default",
  size = "md",
  className = "",
  hover = true,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;
  const paddingClass = variant === "glass" ? "" : (SIZE_CLASSES[size] || SIZE_CLASSES.md);
  const hoverClass = hover ? "transition-colors hover:border-borderInput" : "";

  const classes = [
    variantClass,
    paddingClass,
    hoverClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes} {...props}>
      {children}
    </article>
  );
}
