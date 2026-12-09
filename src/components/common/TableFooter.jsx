import Pagination from "@/components/common/Pagination";

/**
 * Footer row under a paginated table: "Showing X to Y of Z <noun>", optional action, pagination.
 */
export default function TableFooter({
  start,
  end,
  total,
  noun = "items",
  nounSingular,
  action,
  page,
  totalPages,
  onPageChange,
}) {
  const label = total === 1 && nounSingular ? nounSingular : noun;

  return (
    <div className="mt-4 flex flex-col items-center gap-3 border-t border-borderPrimary pt-4 md:flex-row md:justify-between">
      <p className="text-xs text-textSecondary">
        {total === 0
          ? `No ${noun}`
          : `Showing ${start} to ${end} of ${total.toLocaleString("en-US")} ${label}`}
      </p>
      {action}
      <Pagination page={page} totalPages={totalPages} onChange={onPageChange} />
    </div>
  );
}
