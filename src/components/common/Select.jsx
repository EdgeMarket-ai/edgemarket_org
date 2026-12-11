import { LuChevronDown } from "react-icons/lu";

/**
 * Styled native select (keeps keyboard + mobile pickers). Controlled via `value` / `onChange`.
 *
 * options: [{ value, label }]
 */
export default function Select({
  options = [],
  value,
  onChange,
  ariaLabel,
  className = "",
  selectClassName = "",
}) {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        aria-label={ariaLabel}
        className={`edge-input h-10 w-full cursor-pointer appearance-none rounded-lg border border-borderInput bg-bgSurface pr-9 pl-3 text-13 text-textPrimary outline-none transition-[border-color,box-shadow] hover:border-borderAccent focus:border-actionPrimary ${selectClassName}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <LuChevronDown
        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-textSecondary"
        aria-hidden="true"
      />
    </div>
  );
}
