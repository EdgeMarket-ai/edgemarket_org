import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { COMPARE_SIGNAL_KINDS, COMPARE_SUMMARY_COPY } from "@/constants/compareSignals";
import { TONES } from "@/constants/tones";
import { formatIsoDate } from "@/utils/dates";

/**
 * Coloured edge + top glow per signal (full literals so Tailwind can detect them). Applied as a ring and an
 * overlay so they don't fight the Card's own border / background classes.
 */
const TINTS = {
  blue: { ring: "ring-accentBlue/50 shadow-accentBlue/10", glow: "from-accentBlue/15" },
  purple: { ring: "ring-accentPurple/50 shadow-accentPurple/10", glow: "from-accentPurple/15" },
  verify: { ring: "ring-badgeVerify/50 shadow-badgeVerify/10", glow: "from-badgeVerify/15" },
};

/**
 * Topic headline plus one tinted card per signal kind, each listing its dated readings.
 *
 * title:  the topic's milestone name
 * groups: [{ kind, readings: [{ id, date (ISO), value }] }] in display order
 */
export default function SignalSummaryCard({ title, groups = [] }) {
  return (
    <Card hover={false} aria-labelledby="compare-summary-title" className="sm:p-6">
      <SectionEyebrow>{COMPARE_SUMMARY_COPY.eyebrow}</SectionEyebrow>
      <h2
        id="compare-summary-title"
        className="mt-2 font-fontPrimary text-2xl font-semibold text-textPrimary sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm text-textSecondary sm:text-base">{COMPARE_SUMMARY_COPY.subtitle}</p>

      <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {groups.map(({ kind, readings }) => {
          const config = COMPARE_SIGNAL_KINDS[kind];
          const tone = TONES[config.tone] || TONES.blue;
          const tint = TINTS[config.tone] || TINTS.blue;

          return (
            <li key={kind} className="min-w-0">
              <Card
                hover={false}
                className={`relative flex h-full flex-col overflow-hidden shadow-lg ring-1 sm:p-5 ${tint.ring}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-linear-to-b to-transparent ${tint.glow}`}
                />
                <div className="relative flex h-full flex-col">
                  <Illustration
                    name={config.illustration}
                    tone={config.tone}
                    size={52}
                    className="-m-2 h-13 w-13"
                  />
                  <h3 className="mt-4 font-fontPrimary text-lg font-semibold text-textPrimary">{config.title}</h3>
                  <p className="mt-1 text-13 leading-relaxed text-textSecondary">{config.description}</p>

                  <dl className="mt-auto space-y-3 pt-6">
                    {readings.map((reading) => (
                      <div key={reading.id} className="flex items-center justify-between gap-3">
                        <dt className="text-13 font-medium tracking-wide whitespace-nowrap text-textSecondary uppercase">
                          <time dateTime={reading.date}>{formatIsoDate(reading.date)}</time>
                        </dt>
                        <dd
                          className={`rounded-lg border px-3 py-1.5 text-center text-13 font-semibold ${tone.badge}`}
                        >
                          {reading.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
