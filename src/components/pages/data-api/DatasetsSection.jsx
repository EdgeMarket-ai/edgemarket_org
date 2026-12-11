import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { DATA_API_DATASETS } from "@/constants/dataApi";
import { TONES } from "@/constants/tones";
import SectionTitle from "./SectionTitle";

/** Arrow colour for the gold card (TONES has no gold set). */
const ARROW_CLASSES = { gold: "text-accentGold" };

/**
 * "Explore datasets": four neon cards in their dataset's tone, each linking to the page that shows that data.
 */
export default function DatasetsSection() {
  return (
    <section id="datasets" aria-labelledby="datasets-title" className="scroll-mt-20">
      <SectionTitle id="datasets-title" title={DATA_API_DATASETS.title} />

      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {DATA_API_DATASETS.items.map((dataset) => (
          <li key={dataset.id} className="min-w-0">
            <Card variant="neon" tone={dataset.tone} size="lg" className="group relative flex h-full flex-col">
              <Illustration
                name={dataset.illustration}
                tone={dataset.tone}
                glyph
                size={56}
                className="-ml-1 h-14 w-14"
              />
              <h3 className="mt-4 font-fontPrimary text-xl font-bold leading-snug text-textPrimary">
                {/* Stretched link: the whole card is clickable. */}
                <Link href={dataset.href} className="after:absolute after:inset-0 after:rounded-2xl">
                  {dataset.title}
                </Link>
              </h3>
              <div className="mt-2 flex flex-1 items-end justify-between gap-3">
                <p className="text-sm leading-relaxed text-textSecondary">{dataset.description}</p>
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
