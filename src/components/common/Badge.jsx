const BADGE_VARIANTS = {
  blue: "bg-accentBlue/15 text-accentBlue border-borderAccent",
  cyan: "bg-accentCyan/15 text-accentCyan border-accentCyan/30",
  verify: "bg-badgeVerify/15 text-badgeVerify border-badgeVerify/30",
  purple: "bg-accentPurple/15 text-accentPurple border-accentPurple/30",
  orange: "bg-accentOrange/15 text-accentOrange border-accentOrange/30",
  danger: "bg-danger/15 text-danger border-danger/30",
  neutral: "bg-bgSurface text-textSecondary border-borderPrimary",
};

/**
 * Compact status / tag pill badge consuming EdgeMarket semantic palette tokens.
 */
export default function Badge({
  children,
  variant = "blue",
  className = "",
}) {
  const variantClass = BADGE_VARIANTS[variant] || BADGE_VARIANTS.blue;

  return (
    <span
      className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-11 font-semibold leading-none ${variantClass} ${className}`}
    >
      {children}
    </span>
  );
}
