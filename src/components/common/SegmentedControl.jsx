/**
 * Compact pill toggle group (e.g. 7D / 30D / 90D / 1Y). Controlled: pass `value` and `onChange`.
 */
export default function SegmentedControl({
  options = [],
  value,
  onChange,
  ariaLabel,
  className = "",
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1 rounded-lg border border-borderPrimary bg-bgSurface/60 p-0.5 ${className}`}
    >
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange?.(option.id)}
            className={`h-7 min-w-9 cursor-pointer rounded-md px-2.5 text-11 font-semibold transition-colors ${
              active
                ? "bg-bgActive text-accentBlue ring-1 ring-borderAccent"
                : "text-textSecondary hover:text-textPrimary"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
