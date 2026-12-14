import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { DATA_API_DATASET_PAGE, DATA_API_DATASETS } from "@/constants/dataApi";
import { TONES } from "@/constants/tones";
import SectionTitle from "./SectionTitle";

/** Arrow colour for the gold card (TONES has no gold set). */
const ARROW_CLASSES = { gold: "text-accentGold" };

/**
 * "Explore other datasets": a neon card for every dataset except the current one, each opening that
 * dataset's page (the same links as the Data API dataset cards).
 *
 * currentId: id of the dataset this page is about (see DATA_API_DATASETS).
 */
export default function OtherDatasetsSection({ currentId }) {
  const others = DATA_API_DATASETS.items.filter((dataset) => dataset.id !== currentId);

  return (
    <section aria-labelledby="other-datasets-title">
      <SectionTitle id="other-datasets-title" title={DATA_API_DATASET_PAGE.otherDatasetsTitle} />

      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {others.map((dataset) => (
          <li key={dataset.id} className="min-w-0">
            <Card variant="neon" tone={dataset.tone} className="group relative flex h-full flex-col sm:p-5">
              <Illustration name={dataset.illustration} tone={dataset.tone} glyph size={40} className="-ml-0.5 h-10 w-10" />
              <div className="mt-3 flex items-center justify-between gap-3">
                <h3 className="font-fontPrimary text-lg font-bold leading-snug text-textPrimary capitalize">
                  {/* Stretched link: the whole card is clickable. */}
                  <Link href={dataset.href} className="after:absolute after:inset-0 after:rounded-2xl">
                    {dataset.title}
                  </Link>
                </h3>
                <LuArrowRight
                  aria-hidden="true"
                  className={`h-4.5 w-4.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                    ARROW_CLASSES[dataset.tone] || (TONES[dataset.tone] || TONES.blue).text
                  }`}
                />
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
