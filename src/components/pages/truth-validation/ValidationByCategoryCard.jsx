import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import { VALIDATION_BY_CATEGORY as DATA } from "@/constants/truthValidation";
import { TruthIcon } from "./icons";

/**
 * Table of validation counts and validation rate progress bars per category.
 */
export default function ValidationByCategoryCard({ className = "" }) {
  return (
    <Card className={`flex min-w-0 flex-col p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-badgeVerify/15 text-badgeVerify">
            <TruthIcon name="shieldCheck" className="h-4 w-4" />
          </span>
          {DATA.title}
        </h2>
        <Link href={DATA.href} className="flex shrink-0 items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
          {DATA.linkLabel} <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[22rem] text-xs text-textPrimary">
          <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
            <tr>
              <th scope="col" className="pb-2 pr-2 text-left font-normal">#</th>
              <th scope="col" className="pb-2 pr-3 text-left font-normal">Category</th>
              <th scope="col" className="pb-2 pr-3 text-right font-normal">Outcomes</th>
              <th scope="col" className="pb-2 text-right font-normal">Validation Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderPrimary">
            {DATA.rows.map((row) => (
              <tr key={row.id}>
                <td className="py-2 pr-2 text-textSecondary">{row.id}</td>
                <td className="py-2 pr-3">
                  <span className="flex items-center gap-2 font-medium text-textPrimary">
                    <span style={{ color: row.color }}>
                      <TruthIcon name={row.icon} className="h-4 w-4 shrink-0" />
                    </span>
                    {row.category}
                  </span>
                </td>
                <td className="py-2 pr-3 text-right font-semibold tabular-nums text-textPrimary">
                  {row.outcomes}
                </td>
                <td className="py-2 text-right">
                  <div className="inline-flex items-center justify-end gap-2.5">
                    <span className="h-2 w-20 overflow-hidden rounded-full bg-bgSurface sm:w-24">
                      <span
                        className="block h-full rounded-full bg-badgeVerify"
                        style={{ width: `${row.rate}%` }}
                      />
                    </span>
                    <span className="w-11 text-right font-semibold tabular-nums text-badgeVerify">
                      {row.rate}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
