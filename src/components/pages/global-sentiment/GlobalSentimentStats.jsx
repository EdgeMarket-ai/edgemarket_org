import { SENTIMENT_STATS } from "@/constants/globalSentiment";
import { Change, Icon } from "./icons";
import Sparkline from "./Sparkline";

export default function GlobalSentimentStats() {
  return (
    <ul className="relative grid grid-cols-2 gap-3 md:grid-cols-5">
      {SENTIMENT_STATS.map((s, i) => (
        <li
          key={s.label}
          className="flex flex-col justify-between overflow-hidden rounded-xl border bg-bgSecondary last:col-span-2 md:last:col-span-1"
          style={{ borderColor: `${s.color}88`, boxShadow: `0 0 14px ${s.color}2e, inset 0 0 22px ${s.color}14` }}
        >
          <div className="flex items-start gap-2 p-3 md:p-2 xl:gap-3 xl:p-3">
            <span className="grid h-10 w-10 shrink-0 md:h-8 md:w-8 xl:h-10 xl:w-10 place-items-center rounded-full" style={{ background: `${s.color}2e`, color: s.color }}>
              <Icon name={s.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-textSecondary">{s.label}</p>
              <p className="text-2xl font-bold leading-tight text-textPrimary">{s.value}</p>
              {s.change && <p className="whitespace-nowrap text-[11px]"><Change up={s.up}>{s.change}</Change></p>}
            </div>
          </div>
          <Sparkline color={s.color} id={`gs-stat-${i}`} className="h-7" />
        </li>
      ))}
    </ul>
  );
}
