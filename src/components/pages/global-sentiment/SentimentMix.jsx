import { SENTIMENT_COLORS, SENTIMENT_MIX } from "@/constants/globalSentiment";
import { Change } from "./icons";
import Panel from "./Panel";

export default function SentimentMix({ className }) {
  const { segments, change } = SENTIMENT_MIX;
  return (
    <Panel title="Global Sentiment Mix" className={className}>
      <div className="flex flex-1 flex-wrap items-center justify-center gap-5">
        <div className="relative h-40 w-40">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
            {segments.map((s, i) => {
              const offset = segments.slice(0, i).reduce((sum, x) => sum + x.value, 0);
              // Positive runs counter-clockwise from ~1 o'clock, as in the design
              return (
                <circle
                  key={s.key}
                  cx="50" cy="50" r="43" fill="none" strokeWidth="11" pathLength="100"
                  stroke={SENTIMENT_COLORS[s.key]}
                  strokeDasharray={`${s.value} ${100 - s.value}`}
                  strokeDashoffset={-offset}
                  transform="rotate(62 50 50)"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-3xl font-bold leading-none text-textPrimary">{segments[0].value}%</p>
            <p className="text-sm font-bold text-badgeVerify">{segments[0].label}</p>
            <p className="text-[11px]"><Change up>{change}</Change></p>
          </div>
        </div>
        <ul className="min-w-32 flex-1 space-y-3 text-xs text-textPrimary">
          {segments.map((s) => (
            <li key={s.key} className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: SENTIMENT_COLORS[s.key] }} />
              {s.label}
              <span className="ml-auto text-sm font-bold">{s.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
