/**
 * Large heading that opens each Data API section; children sit beside it (e.g. a badge).
 */
export default function SectionTitle({ id, children, title }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <h2 id={id} className="font-fontPrimary text-2xl font-bold text-textPrimary sm:text-3xl">
        {title}
      </h2>
      {children}
    </div>
  );
}
