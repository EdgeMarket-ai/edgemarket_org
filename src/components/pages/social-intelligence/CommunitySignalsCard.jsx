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
              {/* Text sits above the trend line, which is anchored bottom-right (it may run behind the
                  stat line, as in the design). The line is smaller in narrow cards (container query). */}
              <Card hover={false} className="@container relative flex h-full gap-3.5">
                <span
                  className={`edge-orb-glow flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tone.orb}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="relative z-10 flex min-w-0 flex-1 flex-col">
                  <h3 className={`text-sm font-semibold ${tone.text}`}>{signal.title}</h3>
                  <p className="text-sm text-textPrimary">{signal.subject}</p>
                  <p className="mt-3 text-xs text-textSecondary">{signal.stat}</p>
                  <p className={`mt-1.5 text-xs font-medium ${tone.text}`}>{signal.tag}</p>
                </div>
                <Sparkline
                  data={signal.sparkline}
                  tone={signal.tone}
                  glow
                  showPeakDots
                  areaOpacity={0.45}
                  className="absolute right-4 bottom-4 h-9 w-24 @sm:h-12 @sm:w-32"
                />
              </Card>
            </li>
          );
        })}
      </ul>
    </DashboardPanel>
  );
}
