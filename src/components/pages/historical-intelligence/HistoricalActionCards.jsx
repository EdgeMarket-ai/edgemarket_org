import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import { HISTORICAL_ACTIONS } from "@/constants/historicalIntelligence";
import { TONES } from "@/constants/tones";

/**
 * Two follow-up actions (compare signals, verify a record). Each whole card is a link.
 */
export default function HistoricalActionCards() {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {HISTORICAL_ACTIONS.map((action) => {
        const Icon = action.icon;
        const tone = TONES[action.tone] || TONES.blue;

        return (
          <li key={action.id}>
            <Link href={action.href} className="group block h-full rounded-xl">
              <Card className="flex h-full items-center gap-4 sm:gap-5 sm:p-5">
                <Icon className={`h-9 w-9 shrink-0 sm:h-10 sm:w-10 ${tone.text}`} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <h2 className="font-fontPrimary text-lg font-semibold text-textPrimary">{action.title}</h2>
                  <p className="mt-1 text-13 leading-relaxed text-textSecondary">{action.description}</p>
                </div>
                <LuArrowRight
                  className="h-5 w-5 shrink-0 text-accentBlue transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Card>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
