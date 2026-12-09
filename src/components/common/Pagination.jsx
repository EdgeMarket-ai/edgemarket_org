import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

/** Page numbers to show: first few, current neighbourhood, and the last page, with gaps as "…". */
function getPageItems(page, totalPages) {
  const pages = new Set([1, 2, 3, page - 1, page, page + 1, totalPages]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  return sorted.flatMap((p, index) =>
    index > 0 && p - sorted[index - 1] > 1 ? [`gap-${p}`, p] : [p],
  );
}

const BUTTON_BASE =
  "flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-md px-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/**
 * Compact numbered pagination. Controlled: pass `page`, `totalPages` and `onChange`.
 */
export default function Pagination({ page = 1, totalPages = 1, onChange, className = "" }) {
  const go = (next) => onChange?.(Math.min(Math.max(next, 1), totalPages));

  return (
    <nav aria-label="Pagination" className={className}>
      <ul className="flex items-center gap-1">
        <li>
          <button
            type="button"
            onClick={() => go(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
            className={`${BUTTON_BASE} text-textSecondary hover:text-textPrimary`}
          >
            <LuChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </li>
        {getPageItems(page, totalPages).map((item) =>
          typeof item === "string" ? (
            <li key={item} aria-hidden="true" className="px-1 text-xs text-textPlaceholder">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                onClick={() => go(item)}
                aria-current={item === page ? "page" : undefined}
                className={`${BUTTON_BASE} ${
                  item === page
                    ? "bg-actionPrimary text-textOnAction"
                    : "text-textSecondary hover:bg-bgSurface hover:text-textPrimary"
                }`}
              >
                {item}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            onClick={() => go(page + 1)}
            disabled={page >= totalPages}
            aria-label="Next page"
            className={`${BUTTON_BASE} text-textSecondary hover:text-textPrimary`}
          >
            <LuChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
