import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";

/**
 * Page breadcrumb trail. The last item is rendered as the current page.
 *
 * items: [{ label, href? }]
 */
export default function Breadcrumbs({ items = [], className = "" }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs lg:text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {isLast || !item.href ? (
                <span aria-current={isLast ? "page" : undefined} className="text-textSecondary">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="text-accentBlue transition-colors hover:text-accentCyan">
                  {item.label}
                </Link>
              )}
              {!isLast && (
                <LuChevronRight className="h-3 w-3 text-textPlaceholder" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
