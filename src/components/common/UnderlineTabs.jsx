/**
 * Underlined tab strip. Controlled: pass `value` and `onChange`.
 * Items with an `href` render as in-page links (e.g. "#markets"); others render as buttons.
 *
 * items: [{ id, label, href? }]
 * size: "md" for page-level tabs, "sm" for tabs inside a panel.
 */
const SIZE_CLASSES = {
  sm: "gap-5 text-xs",
  md: "gap-7 text-13",
};

export default function UnderlineTabs({
  items = [],
  value,
  onChange,
  size = "md",
  ariaLabel,
  className = "",
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`edge-scrollbar-hidden relative flex overflow-x-auto ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value;
        const classes = `relative shrink-0 cursor-pointer pb-3 font-medium whitespace-nowrap transition-colors ${
          active ? "text-textPrimary" : "text-textSecondary hover:text-textPrimary"
        }`;
        const indicator = (
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full transition-colors ${
              active ? "bg-accentBlue" : "bg-transparent"
            }`}
          />
        );

        return item.href ? (
          <a
            key={item.id}
            href={item.href}
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(item.id)}
            className={classes}
          >
            {item.label}
            {indicator}
          </a>
        ) : (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(item.id)}
            className={classes}
          >
            {item.label}
            {indicator}
          </button>
        );
      })}
    </div>
  );
}
