import { LuArrowUp } from "react-icons/lu";
import Card from "@/components/common/Card";
import { TRUTH_STATS } from "@/constants/truthValidation";
import { TruthIcon } from "./icons";

/**
 * Five toned KPI stat cards for Truth Validation.
 */
export default function TruthValidationStats() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      {TRUTH_STATS.map((stat) => (
        <li key={stat.id} className="min-w-0 last:col-span-2 md:last:col-span-1">
          <Card
            variant="neon"
            tone={stat.tone}
            size="md"
            className="flex h-full flex-col items-center justify-center text-center"
          >
            <span
              className="grid h-10 w-10 place-items-center rounded-full"
              style={{ backgroundColor: `${stat.color}24`, color: stat.color }}
            >
              <TruthIcon name={stat.icon} className="h-5 w-5" />
            </span>

            <p className="mt-2 text-xs text-textSecondary">{stat.label}</p>
            <p className="mt-1 font-fontPrimary text-2xl font-bold tabular-nums text-textPrimary sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-badgeVerify">
              <LuArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
              {stat.change}
            </p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
