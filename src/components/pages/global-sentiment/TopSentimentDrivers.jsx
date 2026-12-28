import { SENTIMENT_DRIVERS } from "@/constants/globalSentiment";
import { Icon } from "./icons";
import Panel from "./Panel";

export default function TopSentimentDrivers({ className }) {
  return (
    <Panel title="Top Sentiment Drivers (24h)" linkLabel="View all" className={className}>
      <ol className="space-y-1.5">
        {SENTIMENT_DRIVERS.map((d, i) => (
          <li key={d.label} className="flex items-center gap-3 text-[11px] text-white">
            <span className="w-3">{i + 1}</span>
            <span style={{ color: d.color }}><Icon name={d.icon} className="h-4 w-4" /></span>
            <span className="min-w-0 flex-1 truncate">{d.label}</span>
            <span className="w-14 rounded-md bg-[#0d4a2b] py-0.5 text-center font-semibold text-[#4dff91]">{d.score}</span>
            <span className="w-24 shrink-0 text-right text-[#c3d1ee]">Volume: {d.volume}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
