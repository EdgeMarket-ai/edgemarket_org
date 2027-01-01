import { LuArrowUp } from "react-icons/lu";
import Card from "@/components/common/Card";
import { PREDICTION_STATS } from "@/constants/predictionIntelligence";
import { Icon } from "./icons";

export default function PredictionStats() {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {PREDICTION_STATS.map((s) => (
        <li key={s.label} className="flex [&>*]:flex-1">
          <Card variant="neon" tone={s.tone} className="p-3">
            <div className="flex items-center gap-3">
              <Icon name={s.icon} className={`h-9 w-9 shrink-0 ${s.text}`} />
              <div className="min-w-0">
                <p className="text-xs text-textSecondary">{s.label}</p>
                <p className="text-2xl font-bold leading-tight text-textPrimary">{s.value}</p>
                <p className="flex items-center gap-0.5 whitespace-nowrap text-xs font-semibold text-badgeVerify">
                  <LuArrowUp aria-hidden="true" />{s.change}
                </p>
              </div>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}
