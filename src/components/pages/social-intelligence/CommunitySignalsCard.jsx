import { LuArrowUp, LuFlame, LuPin, LuSquareCheck, LuUser } from "react-icons/lu";
import Sparkline from "@/components/charts/Sparkline";
import Card from "@/components/common/Card";
import DashboardPanel from "@/components/common/DashboardPanel";
import { COMMUNITY_SIGNALS } from "@/constants/socialIntelligence";
import { TONES } from "@/constants/tones";

const SIGNAL_ICONS = {
  "rising-support": { Icon: LuSquareCheck, color: "#10b981" },
  "growing-opposition": { Icon: LuFlame, color: "#ef4444" },
  "trending-narrative": { Icon: LuPin, color: "#a855f7" },
  "new-interest": { Icon: LuUser, color: "#3b82f6" },
};

/**
 * Auto-detected community votes & social signals (rising support, growing opposition, narratives, new interest).
 */
export default function CommunitySignalsCard({ className = "" }) {
  return (
    <DashboardPanel
      id="community-signals"
      titleId="community-signals-title"
      title={COMMUNITY_SIGNALS.title}
      info={COMMUNITY_SIGNALS.infoLabel}
      subtitle={COMMUNITY_SIGNALS.subtitle}
      viewAll={{ label: COMMUNITY_SIGNALS.viewAllLabel, href: COMMUNITY_SIGNALS.viewAllHref }}
      className={className}
    >
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        {COMMUNITY_SIGNALS.items.map((signal) => {
          const cardTone = signal.id === "growing-opposition" ? "danger" : signal.tone;
          const tone = TONES[cardTone] || TONES.blue;
          const { Icon, color } = SIGNAL_ICONS[signal.id] || SIGNAL_ICONS["new-interest"];
          const deltaColor = cardTone === "danger" ? "text-danger" : "text-badgeVerify";

          return (
            <li key={signal.id} className="min-w-0">
              <Card
                variant="neon"
                tone={cardTone}
                hover={false}
                className="flex h-full flex-col justify-between gap-3 p-3.5"
              >
                <div className="flex items-start gap-3">
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                    style={{ backgroundColor: `${color}26`, color }}
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className={`text-sm font-semibold leading-snug ${tone.text}`}>
                      {signal.title}
                    </h3>
                    <p className="text-xs text-textPrimary">{signal.subject}</p>
                  </div>
                </div>

                <p className="whitespace-nowrap text-center text-[11px] text-textSecondary">
                  {signal.stat}
                </p>

                <div className="flex items-end justify-between gap-3">
                  <Sparkline
                    data={signal.sparkline}
                    tone={cardTone}
                    glow
                    showPeakDots
                    areaOpacity={0.45}
                    className="h-9 flex-1"
                  />
                  <span className={`inline-flex shrink-0 items-center gap-0.5 text-sm font-bold tabular-nums ${deltaColor}`}>
                    <LuArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
                    {signal.tag}
                  </span>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </DashboardPanel>
  );
}
