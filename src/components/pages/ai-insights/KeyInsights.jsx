import { KEY_INSIGHTS } from "@/constants/aiInsights";
import Sparkline from "@/components/pages/global-sentiment/Sparkline";
import AiPanel from "./AiPanel";
import { Icon } from "./icons";

export default function KeyInsights({ className }) {
  return (
    <AiPanel title="Key Insights Today" className={className}>
      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
        {KEY_INSIGHTS.map((card, i) => (
          <article key={card.title} className="flex flex-col overflow-hidden rounded-xl border"
            style={{ borderColor: card.color, background: `linear-gradient(135deg, ${card.color}24, var(--bg-surface) 80%)`, boxShadow: `0 0 12px ${card.color}33` }}>
            <div className="flex-1 p-2.5">
              <h3 className="flex items-center gap-2 text-xs font-bold text-textPrimary">
                <span style={{ color: card.color }}><Icon name={card.icon} className="h-7 w-7 shrink-0" /></span>
                {card.title}
              </h3>
              <p className="mt-2 text-[11px] text-textSecondary">{card.text}</p>
            </div>
            <Sparkline color={card.color} id={`ai-insight-${i}`} className="h-8" />
          </article>
        ))}
      </div>
    </AiPanel>
  );
}
