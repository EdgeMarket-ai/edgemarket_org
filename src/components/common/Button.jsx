import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-actionPrimary text-textOnAction hover:bg-actionHover border border-transparent shadow-sm",
  secondary:
    "bg-bgSurface text-textPrimary border border-borderInput hover:border-borderAccent hover:bg-bgActive/40",
  ghost:
    "bg-transparent text-textSecondary hover:text-textPrimary hover:bg-bgSurface/60 border border-transparent",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
  md: "h-10 px-4 text-13 rounded-lg gap-2",
  lg: "h-11 px-5 text-sm rounded-xl gap-2",
};

/**
 * Reusable button primitive supporting action variants, sizes, and optional Link rendering.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center font-medium transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
