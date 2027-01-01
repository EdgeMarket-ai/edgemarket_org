import CtaBanner from "@/components/common/CtaBanner";
import { RANKINGS_CTA } from "@/constants/intelligenceRankings";

/**
 * Closing CTA banner pointing readers to Historical Intelligence.
 */
export default function RankingsCta() {
  return <CtaBanner {...RANKINGS_CTA} />;
}
