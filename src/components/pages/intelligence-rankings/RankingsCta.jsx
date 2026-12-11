import { LuArrowRight, LuHistory } from "react-icons/lu";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import { RANKINGS_CTA } from "@/constants/intelligenceRankings";

/**
 * Closing bar pointing readers on to Historical Intelligence.
 */
export default function RankingsCta() {
  return (
    <Card
      hover={false}
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5"
    >
      <h2 className="flex items-center gap-3 font-fontPrimary text-lg font-semibold text-textPrimary sm:text-xl">
        <LuHistory className="h-6 w-6 shrink-0 text-textSecondary" aria-hidden="true" />
        {RANKINGS_CTA.title}
      </h2>
      <Button
        href={RANKINGS_CTA.href}
        size="lg"
        className="shrink-0 self-start shadow-lg shadow-actionPrimary/30 sm:self-auto"
      >
        <span>{RANKINGS_CTA.ctaLabel}</span>
        <LuArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </Card>
  );
}
