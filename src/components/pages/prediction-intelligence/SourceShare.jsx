import { SOURCE_SHARE } from "@/constants/predictionIntelligence";
import Panel from "./Panel";

export default function SourceShare({ className }) {
  const { segments, total, unit } = SOURCE_SHARE;

  return (
    <Panel title="Prediction Sources (24h)" className={className}>
      <div className="flex flex-1 flex-wrap items-center justify-center gap-4">
        <div className="relative h-36 w-36 shrink-0">
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="h-full w-full -rotate-90"
          >
            {segments.map((s, i) => (
              <circle
                key={s.label}
                className={s.text}
                cx="50"
                cy="50"
                r="43"
                fill="none"
                stroke="currentColor"
                strokeWidth="11"
                pathLength="100"
                strokeDasharray={`${s.value} ${100 - s.value}`}
                strokeDashoffset={
                  -segments.slice(0, i).reduce((sum, x) => sum + x.value, 0)
                }
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-2xl font-bold leading-none text-textPrimary">
              {total}
            </p>
            <p className="text-[11px] text-textSecondary">{unit}</p>
          </div>
        </div>
        <ul className="min-w-40 flex-1 space-y-3 text-[11px] text-textPrimary">
          {segments.map((s) => (
            <li key={s.label} className="flex items-center gap-2">
              <span
                className={`h-3 w-3 shrink-0 rounded-full bg-current ${s.text}`}
              />
              <span className="whitespace-nowrap">{s.label}</span>
              <span className="ml-auto text-xs font-bold">{s.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
