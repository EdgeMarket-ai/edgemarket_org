import { CONFIDENCE_METER as LEVELS } from "@/constants/aiInsights";
import AiPanel from "./AiPanel";

export default function ConfidenceMeter({ className }) {
  const total = LEVELS.reduce((sum, l) => sum + l.value, 0);

  return (
    <AiPanel title="AI Confidence Meter" className={className}>
      <div className="flex flex-1 flex-wrap items-center justify-center gap-3">
        <div className="relative h-36 w-36 shrink-0">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full -rotate-90">
            {LEVELS.map((l, i) => {
              const offset = LEVELS.slice(0, i).reduce((sum, x) => sum + x.value, 0);
              const size = (l.value / total) * 100;
              return (
                <circle key={l.label} cx="50" cy="50" r="43" fill="none" strokeWidth="11" pathLength="100"
                  stroke={l.color} strokeDasharray={`${size} ${100 - size}`} strokeDashoffset={(-offset / total) * 100} />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-3xl font-bold leading-none text-textPrimary">{LEVELS[0].value}%</p>
            <p className="mt-1 text-center text-[11px] font-bold leading-tight text-badgeVerify">High<br />Confidence</p>
          </div>
        </div>
        <ul className="min-w-40 flex-1 space-y-2.5 text-[11px] text-textPrimary">
          {LEVELS.map((l) => (
            <li key={l.label} className="flex items-center gap-2">
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: l.color }} />
              <span className="whitespace-nowrap">{l.label}</span>
              <span className="ml-auto text-xs font-bold">{l.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </AiPanel>
  );
}
