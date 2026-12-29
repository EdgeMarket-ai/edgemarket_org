import { REGION_SENTIMENT } from "@/constants/globalSentiment";
import { Change } from "./icons";
import Panel from "./Panel";
import { WORLD_DOTS } from "./mapPaths";

const DOT_COLORS = { americas: "#1fc8e8", emea: "#4f7dff", apac: "#a855f7" };

export default function SentimentByRegion({ className }) {
  return (
    <Panel title="Global Sentiment by Region" linkLabel="View details" className={className}>
      <div className="flex flex-1 flex-col justify-center">
        <div className="relative">
          <svg viewBox="0 0 600 260" className="w-full" role="img" aria-label="World map of sentiment by region">
            {Object.entries(WORLD_DOTS).map(([key, d]) => (
              <path key={key} d={d} stroke={DOT_COLORS[key]} strokeWidth="3" strokeLinecap="round" />
            ))}
          </svg>
          {REGION_SENTIMENT.map((r) => (
            <span
              key={r.name}
              aria-hidden="true"
              className="absolute hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white sm:block"
              style={{ left: `${r.dot.x}%`, top: `${r.dot.y}%`, boxShadow: `0 0 0 5px ${r.color}66, 0 0 16px 6px ${r.color}` }}
            />
          ))}
          {/* Cards sit on the map from sm up, and stack below it on phones */}
          <ul className="mt-2 grid grid-cols-2 gap-2 sm:mt-0 sm:block">
            {REGION_SENTIMENT.map((r) => (
              <li
                key={r.name}
                className="rounded-md border bg-bgSecondary/90 px-2 py-1 text-[11px] leading-tight text-textPrimary backdrop-blur-sm sm:absolute sm:left-[var(--x)] sm:top-[var(--y)]"
                style={{ borderColor: r.color, "--x": `${r.label.x}%`, "--y": `${r.label.y}%` }}
              >
                <p className="font-bold">{r.name}</p>
                <p>{r.value}</p>
                <Change up>{r.change}</Change>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}
