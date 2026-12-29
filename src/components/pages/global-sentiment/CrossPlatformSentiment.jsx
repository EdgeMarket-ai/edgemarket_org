import { CROSS_PLATFORM } from "@/constants/globalSentiment";
import { Icon } from "./icons";
import Panel from "./Panel";

export default function CrossPlatformSentiment({ className }) {
  return (
    <Panel title="Cross-Platform Sentiment" className={className}>
      <ul className="flex flex-1 flex-col justify-around gap-3">
        {CROSS_PLATFORM.map((p) => (
          <li key={p.label} className="flex items-center gap-3 text-xs text-textPrimary">
            <span style={{ color: p.color }}><Icon name={p.icon} className="h-5 w-5" /></span>
            <span className="w-32 shrink-0 truncate">{p.label}</span>
            <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-bgSurface">
              <span className="block h-full rounded-full bg-badgeVerify" style={{ width: `${p.value}%` }} />
            </span>
            <span className="w-9 text-right text-sm font-bold">{p.value}%</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
