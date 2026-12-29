import { LuCheck } from "react-icons/lu";
import Card from "@/components/common/Card";
import { PREDICTION_SOURCES } from "@/constants/predictionIntelligence";
import { tint } from "./icons";

export default function PredictionSources() {
  return (
    <Card variant="default" tone="blue" className="p-3">
      <div className="grid items-center gap-3 md:grid-cols-[auto_1fr_1fr_1fr]">
        <h2 className="px-2 text-base font-bold text-textPrimary">Prediction Sources</h2>
        {PREDICTION_SOURCES.map((s) => (
          <Card key={s.name} variant="neon" tone={s.tone} className="p-2">
            <div className="flex items-center gap-2">
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${s.text}`} style={tint}>
                <LuCheck aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
              </span>
              <p className="min-w-0 text-sm font-bold leading-tight text-textPrimary">
                {s.name}
                <span className="block text-[11px] font-normal text-textSecondary">({s.note})</span>
              </p>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
}
