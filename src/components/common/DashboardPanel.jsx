import Link from "next/link";
import { LuArrowRight, LuInfo } from "react-icons/lu";
import Card from "@/components/common/Card";

/**
 * Shared dashboard panel: Card with a title row (optional icon, info hint, subtitle, header action / link)
 * and an optional full-width "Explore …" footer link pinned to the bottom.
 * Pass `id` to make the panel an in-page scroll target.
 */
export default function DashboardPanel({
  id,
  title,
  titleId,
  icon,
  info,
  subtitle,
  headerAction,
  viewAll,
  footer,
  children,
  className = "",
  bodyClassName = "",
}) {
  return (
    <Card
      id={id}
      hover={false}
      aria-labelledby={titleId}
      className={`flex min-w-0 flex-col ${id ? "scroll-mt-20" : ""} ${className}`}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2
            id={titleId}
            className="flex items-center gap-2 font-fontPrimary text-base font-semibold text-textPrimary"
          >
            {icon}
            {title}
            {info && (
              <LuInfo
                role="img"
                aria-label={info}
                title={info}
                className="h-3.5 w-3.5 shrink-0 text-textPlaceholder"
              />
            )}
          </h2>
          {subtitle && <p className="mt-1 text-xs text-textSecondary">{subtitle}</p>}
        </div>
        {headerAction}
        {viewAll && (
          <Link
            href={viewAll.href}
            className="text-xs font-medium text-accentBlue transition-colors hover:text-accentCyan"
          >
            {viewAll.label || "View all"}
          </Link>
        )}
      </header>

      <div className={`mt-4 flex-1 ${bodyClassName}`}>{children}</div>

      {footer && (
        <Link
          href={footer.href}
          className="group mt-4 flex items-center justify-between rounded-lg border border-borderPrimary bg-bgSurface/40 px-4 py-2.5 text-xs font-medium text-accentBlue transition-colors hover:border-borderAccent hover:text-accentCyan"
        >
          <span>{footer.label}</span>
          <LuArrowRight
            className="h-3.5 w-3.5 text-textSecondary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accentCyan"
            aria-hidden="true"
          />
        </Link>
      )}
    </Card>
  );
}
