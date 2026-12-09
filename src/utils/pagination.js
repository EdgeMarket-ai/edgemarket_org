/**
 * Page window for a paginated list: clamps the page and returns the 1-based item range shown.
 */
export function getPageWindow(total, page, pageSize) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = total === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, total);
  return { totalPages, currentPage, start, end };
}
