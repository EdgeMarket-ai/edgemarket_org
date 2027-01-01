import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import { RECENT_VALIDATED_OUTCOMES as DATA } from "@/constants/truthValidation";
import { TruthIcon } from "./icons";

const RESULT_STYLES = {
  YES: "text-badgeVerify",
  NO: "text-danger",
  PENDING: "border border-accentGold/40 bg-accentGold/15 text-accentGold px-2 py-0.5 rounded-md",
};

const SOURCE_STYLES = {
  Web3: "border-accentBlue/40 bg-accentBlue/15 text-accentBlue",
  Web2: "border-accentCyan/40 bg-accentCyan/15 text-accentCyan",
  GP: "border-accentPurple/40 bg-accentPurple/15 text-accentPurple",
};

/**
 * Table of recent validated outcomes with Result status and Source pills.
 */
export default function RecentValidatedOutcomesCard({ className = "" }) {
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
        <table className="w-full min-w-[28rem] text-xs text-textPrimary">
          <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
            <tr>
              <th scope="col" className="pb-2 pr-2 text-left font-normal">#</th>
              <th scope="col" className="pb-2 pr-3 text-left font-normal">Market / Question</th>
              <th scope="col" className="pb-2 pr-3 text-center font-normal">Result</th>
              <th scope="col" className="pb-2 pr-3 text-left font-normal">Validated</th>
              <th scope="col" className="pb-2 text-right font-normal">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderPrimary">
            {DATA.rows.map((row) => (
              <tr key={row.id}>
                <td className="py-2 pr-2 text-textSecondary">{row.id}</td>
                <td className="py-2 pr-3 font-medium text-textPrimary">{row.market}</td>
                <td className="py-2 pr-3 text-center">
                  <span className={`inline-block text-[11px] font-bold ${RESULT_STYLES[row.result] || "text-textPrimary"}`}>
                    {row.result}
                  </span>
                </td>
                <td className="whitespace-nowrap py-2 pr-3 text-textSecondary">{row.date}</td>
                <td className="py-2 text-right">
                  <span className={`inline-block min-w-12 rounded-md border px-2 py-0.5 text-center text-[11px] font-semibold ${SOURCE_STYLES[row.source] || "border-borderPrimary text-textSecondary"}`}>
                    {row.source}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
