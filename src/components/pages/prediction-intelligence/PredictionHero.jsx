import Image from "next/image";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { PREDICTION_HERO } from "@/constants/predictionIntelligence";

/**
 * Page intro: breadcrumb, title, tagline and description beside the holographic prediction globe.
 */
export default function PredictionHero() {
  return (
    <div className="relative flex items-center justify-between gap-6">
      <div className="relative z-10 max-w-xl">
        <Breadcrumbs items={PREDICTION_HERO.breadcrumbs} />
        <h1 className="mt-4 font-fontPrimary text-3xl font-semibold text-textPrimary sm:text-4xl">
          {PREDICTION_HERO.title}
        </h1>
        <p className="mt-2 text-base text-textPrimary sm:text-lg">{PREDICTION_HERO.tagline}</p>
        <p className="mt-4 max-w-lg text-13 leading-relaxed text-textSecondary">
          {PREDICTION_HERO.description}
        </p>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none -my-6 hidden w-44 shrink-0 select-none sm:block md:w-52 xl:mr-8 xl:w-60"
      >
        <Image
          src={PREDICTION_HERO.image}
          alt=""
          width={1269}
          height={1239}
          preload
          sizes="(min-width: 1280px) 240px, 208px"
          className="edge-glow-image edge-glow-centered h-auto w-full"
        />
      </div>
    </div>
  );
}
