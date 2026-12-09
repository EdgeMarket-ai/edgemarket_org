const ALIGN_CLASSES = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/**
 * Lightweight data table. Scrolls horizontally on narrow screens instead of squashing columns.
 *
 * columns: [{ key, header, align?, className?, headerClassName?, render?(row, index) }]
 * rows:    [{ id, ...fields }]
 * emptyLabel: message shown in a single row when `rows` is empty.
 * comfortable: taller rows and larger, lighter header text (for tables with rich cells).
 */
export default function DataTable({
  columns = [],
  rows = [],
  caption,
  minWidthClass = "min-w-full",
  emptyLabel,
  comfortable = false,
  className = "",
}) {
  return (
    <div className={`edge-scrollbar-hidden relative -mx-1 overflow-x-auto px-1 ${className}`}>
      <table className={`w-full border-collapse text-xs ${minWidthClass}`}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-borderPrimary/70">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`font-medium whitespace-nowrap ${
                  comfortable
                    ? "pb-3 text-xs text-textSecondary"
                    : "pb-2.5 text-11 text-textPlaceholder"
                } ${ALIGN_CLASSES[column.align] || ALIGN_CLASSES.left} ${column.headerClassName || ""}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-borderPrimary/50">
          {rows.map((row, index) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`align-middle ${comfortable ? "py-4" : "py-3.5"} ${
                    ALIGN_CLASSES[column.align] || ALIGN_CLASSES.left
                  } ${column.className || ""}`}
                >
                  {column.render ? column.render(row, index) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && emptyLabel && (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-xs text-textSecondary">
                {emptyLabel}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
