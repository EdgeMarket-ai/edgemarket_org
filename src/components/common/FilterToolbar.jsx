import { LuSearch } from "react-icons/lu";
import Input from "@/components/common/Input";
import Select from "@/components/common/Select";

/**
 * Search box + row of select filters above a data table. Fully controlled by the parent.
 *
 * search:  { value, onChange(value), placeholder }
 * filters: [{ id, options, value, onChange(value), ariaLabel, className? }]
 * inlineFrom: breakpoint ("lg" | "xl") from which search and filters share one row — use "xl"
 *             when there are many filters so they don't overflow narrower panels.
 */
const INLINE_LAYOUTS = {
  lg: {
    row: "lg:flex-row lg:items-center lg:justify-between",
    search: "lg:max-w-xs",
    filters: "lg:flex lg:w-auto",
  },
  xl: {
    row: "xl:flex-row xl:items-center xl:justify-between",
    search: "xl:max-w-xs",
    filters: "xl:flex xl:w-auto",
  },
};

export default function FilterToolbar({ search, filters = [], inlineFrom = "lg" }) {
  const layout = INLINE_LAYOUTS[inlineFrom] || INLINE_LAYOUTS.lg;
  const columns = {
    1: "sm:grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-2 md:grid-cols-4",
  };

  return (
    <div className={`flex flex-col gap-3 ${layout.row}`}>
      {search && (
        <div className={`relative w-full ${layout.search}`}>
          <LuSearch
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-textPlaceholder"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={search.value}
            onChange={(event) => search.onChange(event.target.value)}
            placeholder={search.placeholder}
            aria-label={search.placeholder}
            className="h-10 pl-9"
          />
        </div>
      )}

      <div className={`grid grid-cols-1 gap-3 ${layout.filters} ${columns[filters.length] || columns[3]}`}>
        {filters.map((filter) => (
          <Select
            key={filter.id}
            options={filter.options}
            value={filter.value}
            onChange={filter.onChange}
            ariaLabel={filter.ariaLabel}
            className={filter.className}
          />
        ))}
      </div>
    </div>
  );
}
