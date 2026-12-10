import Card from "@/components/common/Card";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  TIMELINE_COPY,
  TIMELINE_LEGEND,
  TIMELINE_STEP_TONES,
} from "@/constants/historicalIntelligence";
import { TONES } from "@/constants/tones";
import { formatIsoDate, isoYear } from "@/utils/dates";

/** Solid legend dots per tone (full literals so Tailwind can detect them). */
const DOT_CLASSES = {
  blue: "bg-accentBlue",
  purple: "bg-accentPurple",
  verify: "bg-badgeVerify",
};

/**
 * Milestone timeline: glowing nodes joined by a line, each with its date, what happened and the reading
 * at that point. Runs left to right from md up and top to bottom on phones.
 * When every step falls in one year the year moves to a footnote instead of repeating on each date.
 *
 * timeline: { title, steps: [{ id, date (ISO), title, kind, value }] }
 */
export default function IntelligenceTimeline({ timeline }) {
  const { title, steps } = timeline;
  const years = [...new Set(steps.map((step) => isoYear(step.date)))];
  const singleYear = years.length === 1 ? years[0] : null;

  return (
    <Card hover={false} aria-labelledby="intelligence-timeline-title" className="sm:p-6">
      <SectionEyebrow>{TIMELINE_COPY.eyebrow}</SectionEyebrow>
      <h2
        id="intelligence-timeline-title"
        className="mt-2 font-fontPrimary text-2xl font-semibold text-textPrimary sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm text-textSecondary sm:text-base">{TIMELINE_COPY.subtitle}</p>

      <ol className="mt-8 grid grid-cols-1 md:grid-cols-5">
        {steps.map((step, index) => {
          const tone = TONES[TIMELINE_STEP_TONES[step.kind]] || TONES.blue;
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.id}
              className="relative flex gap-4 pb-7 last:pb-0 md:flex-col md:items-center md:gap-0 md:pb-0"
            >
              {/* Segment from this node's centre to the next one (down on phones, across from md). */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-2 h-full w-0.5 -translate-x-1/2 bg-accentBlue/70 md:left-1/2 md:h-0.5 md:w-full md:translate-x-0 md:-translate-y-1/2"
                />
              )}
              <span
                aria-hidden="true"
                className="edge-orb-glow relative z-10 h-4 w-4 shrink-0 rounded-full border-2 border-accentBlue bg-bgPrimary text-accentBlue"
              />

              <div
                className={`min-w-0 md:mt-5 md:flex md:w-full md:flex-col md:items-center md:px-2 md:text-center xl:px-3 ${
                  index > 0 ? "md:border-l md:border-borderPrimary/60" : ""
                }`}
              >
                <time
                  dateTime={step.date}
                  className="block text-xs font-semibold tracking-wider text-textSecondary uppercase"
                >
                  {formatIsoDate(step.date, singleYear ? "monthDay" : "full")}
                </time>
                <h3 className="mt-1.5 font-fontPrimary text-base font-semibold text-textPrimary md:mt-2">
                  {step.title}
                </h3>
                <span
                  className={`mt-2.5 inline-flex items-center justify-center rounded-lg border px-3 py-1.5 text-13 font-semibold md:mt-3 md:px-2.5 xl:px-3 ${tone.badge}`}
                >
                  {step.value}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-borderPrimary/60 pt-4">
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legend">
          {TIMELINE_LEGEND.map((item) => (
            <li key={item.id} className="flex items-center gap-2 text-13 text-textSecondary">
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${DOT_CLASSES[item.tone]}`} />
              {item.label}
            </li>
          ))}
        </ul>
        {singleYear && <p className="text-13 text-textSecondary">{TIMELINE_COPY.yearNote(singleYear)}</p>}
      </div>
    </Card>
  );
}
