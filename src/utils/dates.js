const DAY_MS = 24 * 60 * 60 * 1000;

/** Formats are pinned to UTC so server and browser render the same text (no hydration mismatch). */
const FORMATS = {
  /** "Dec 02, 2026" */
  full: new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" }),
  /** "Dec 02" */
  monthDay: new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", timeZone: "UTC" }),
};

/** Formats an ISO date ("2026-12-02") as "full" or "monthDay". */
export function formatIsoDate(iso, format = "full") {
  return (FORMATS[format] || FORMATS.full).format(new Date(`${iso}T00:00:00Z`));
}

/** Whole days from `fromIso` to `toIso` (positive when `fromIso` is earlier). */
export function daysBetween(fromIso, toIso) {
  return Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / DAY_MS);
}

/** Calendar year of an ISO date. */
export function isoYear(iso) {
  return Number(iso.slice(0, 4));
}
