import Sparkline from "@/components/charts/Sparkline";
import Card from "@/components/common/Card";
import DashboardPanel from "@/components/common/DashboardPanel";
import { COMMUNITY_SIGNAL_ICON_MAP, COMMUNITY_SIGNALS } from "@/constants/socialIntelligence";
import { TONES } from "@/constants/tones";

/**
 * Auto-detected community signals (rising support, growing opposition, narratives, new interest).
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
          const Icon = COMMUNITY_SIGNAL_ICON_MAP[signal.id];
          const tone = TONES[signal.tone] || TONES.blue;

          return (
            <li key={signal.id} className="min-w-0">
              <Card hover={false} className="flex h-full gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 ${tone.ring}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className={`text-13 font-semibold ${tone.text}`}>{signal.title}</h3>
                  <p className="text-xs text-textPrimary">{signal.subject}</p>
                  <div className="mt-2 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-11 text-textSecondary">{signal.stat}</p>
                      <p className={`mt-0.5 text-11 font-medium ${tone.text}`}>{signal.tag}</p>
                    </div>
                    <Sparkline
                      data={signal.sparkline}
                      tone={signal.tone}
                      showArea={false}
                      className="h-8 w-16 shrink-0"
                    />
                  </div>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </DashboardPanel>
  );
}
