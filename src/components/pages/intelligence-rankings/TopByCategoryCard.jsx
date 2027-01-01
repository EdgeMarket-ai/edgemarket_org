import Link from "next/link";
import { LuArrowRight, LuCircleDot, LuEye, LuInfo, LuLayers, LuOrbit, LuTriangle } from "react-icons/lu";
import Card from "@/components/common/Card";
import { TOP_BY_CATEGORY as DATA } from "@/constants/intelligenceRankings";

const CATEGORY_ICONS = {
  orbit: LuOrbit,
  layers: LuLayers,
  circleDot: LuCircleDot,
  triangle: LuTriangle,
  eye: LuEye,
};

/**
 * Top by Category (Accuracy) horizontal progress breakdown.
 */
export default function TopByCategoryCard({ className = "" }) {
  return (
    <Card className={`flex min-w-0 flex-col p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
          {DATA.title}
          <LuInfo aria-hidden="true" title={DATA.infoLabel} className="h-3.5 w-3.5 shrink-0 text-textSecondary" />
        </h2>
        <Link href={DATA.viewAllHref} className="flex shrink-0 items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
          View all <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>

      <ul className="flex flex-1 flex-col justify-between gap-3">
        {DATA.rows.map((row) => {
          const Icon = CATEGORY_ICONS[row.icon] || LuOrbit;
          return (
            <li key={row.id} className="flex items-center gap-3 text-xs">
              <span
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
                style={{ backgroundColor: `${row.color}24`, color: row.color }}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="w-24 shrink-0 truncate font-medium text-textPrimary">{row.label}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-bgSurface">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-badgeVerify to-accentCyan"
                  style={{ width: `${row.accuracy}%` }}
                />
              </span>
              <span className="w-10 shrink-0 text-right font-bold tabular-nums text-badgeVerify">
                {row.accuracy}%
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
