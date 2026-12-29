import { SHIFTING_NOW } from "@/constants/globalSentiment";
import { Icon } from "./icons";
import Panel from "./Panel";
import Sparkline from "./Sparkline";

export default function ShiftingNow() {
  return (
    <Panel title="What's Shifting Now" linkLabel="View all">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {SHIFTING_NOW.map((card, i) => (
          <article
            key={card.title}
            className="flex flex-col overflow-hidden rounded-xl border"
            style={{ borderColor: card.color, background: `linear-gradient(135deg, ${card.color}24, var(--bg-surface) 75%)`, boxShadow: `0 0 12px ${card.color}33` }}
          >
            <div className="flex flex-1 gap-3 p-3">
              <span style={{ color: card.color }}><Icon name={card.icon} className="h-8 w-8 shrink-0" /></span>
              <div>
                <h3 className="text-sm font-bold text-textPrimary">{card.title}</h3>
                <p className="mt-1 text-xs text-textSecondary">{card.text}</p>
              </div>
            </div>
            <Sparkline color={card.color} id={`gs-shift-${i}`} className="h-8" />
          </article>
        ))}
      </div>
    </Panel>
  );
}
