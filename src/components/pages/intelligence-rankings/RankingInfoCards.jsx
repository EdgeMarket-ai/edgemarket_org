import Card from "@/components/common/Card";
import { TONES } from "@/constants/tones";

/**
 * Pair of explainer cards under the leaderboard (how it is ranked, what the numbers mean).
 * A point given as { label, tab, text } turns its label into a button that opens that tab.
 *
 * cards: [{ id, title, icon, tone, points: [string | { label, tab, text }] }]
 */
export default function RankingInfoCards({ cards = [], onSelectTab }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {cards.map((card) => {
        const Icon = card.icon;
        const tone = TONES[card.tone] || TONES.blue;
        const titleId = `${card.id}-title`;

        return (
          <Card key={card.id} hover={false} aria-labelledby={titleId} className="sm:p-5">
            <h2 id={titleId} className="flex items-center gap-3 font-fontPrimary text-base font-semibold text-textPrimary sm:text-lg">
              {Icon && <Icon className={`h-6 w-6 shrink-0 ${tone.text}`} aria-hidden="true" />}
              {card.title}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {card.points.map((point) => {
                const key = typeof point === "string" ? point : point.label;
                return (
                  <li key={key} className="flex gap-3 text-13 leading-relaxed text-textSecondary sm:text-sm">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accentBlue" />
                    {typeof point === "string" ? (
                      <span>{point}</span>
                    ) : (
                      <span>
                        <button
                          type="button"
                          onClick={() => onSelectTab?.(point.tab)}
                          className="cursor-pointer font-semibold text-textPrimary underline-offset-2 transition-colors hover:text-accentBlue hover:underline"
                        >
                          {point.label}
                        </button>
                        <span aria-hidden="true"> · </span>
                        {point.text}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Card>
        );
      })}
    </div>
  );
}
