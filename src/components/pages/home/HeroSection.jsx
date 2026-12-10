import Image from "next/image";
import { LuArrowRight, LuPlay } from "react-icons/lu";
import Button from "@/components/common/Button";
import { HERO_CONTENT } from "@/constants/home";
import HeroTrustStrip from "./HeroTrustStrip";
import LiveIntelligencePulse from "./LiveIntelligencePulse";

/**
 * Primary home hero section featuring headline copy, CTAs, layered network globe, and live pulse card.
 */
export default function HeroSection() {
  return (
    <div className="relative flex flex-col gap-10 md:flex-row md:flex-wrap md:items-center md:gap-x-6 lg:min-h-96 lg:flex-nowrap lg:justify-between lg:gap-4 xl:gap-10">
      {/* From lg up the globe and pulse card scale with the hero width (globe ~55%, card ~36%), so the card keeps
          covering only the globe's lower-right part as the viewport narrows towards 1024px. */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto w-3/4 max-w-60 select-none sm:w-2/3 sm:max-w-xs md:order-2 md:mx-0 md:w-2/5 md:max-w-sm md:shrink-0 lg:absolute lg:top-1/2 lg:-right-12 lg:z-0 lg:w-11/20 lg:max-w-none lg:-translate-y-1/2 xl:w-1/2 xl:max-w-xl 2xl:right-0 2xl:w-7/12 2xl:max-w-2xl"
      >
        <Image
          src={HERO_CONTENT.globeImage}
          alt={HERO_CONTENT.globeAlt}
          width={1278}
          height={1231}
          preload
          sizes="(min-width: 1536px) 672px, (min-width: 1280px) 576px, (min-width: 1024px) 504px, 384px"
          className="h-auto w-full object-contain"
        />
      </div>

      {/* At lg the column takes half the width (never narrower than the CTA row) so its copy stays clear of the globe. */}
      <div className="relative z-10 max-w-xl space-y-4 md:order-1 md:min-w-0 md:flex-1 lg:w-1/2 lg:min-w-86 lg:flex-initial xl:w-auto xl:min-w-0">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-px w-6 shrink-0 bg-accentCyan/70"
          />
          <p className="text-11 font-semibold uppercase tracking-widest text-accentCyan">
            {HERO_CONTENT.eyebrow}
          </p>
        </div>

        <h1 className="font-fontPrimary text-2xl font-bold leading-tight tracking-tight text-textPrimary sm:text-2xl lg:text-3xl xl:text-44 2xl:text-52">
          {HERO_CONTENT.headlinePrimary.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          {HERO_CONTENT.headlineAccent.map((line) => (
            <span key={line} className="edge-text-gradient block">
              {line}
            </span>
          ))}
        </h1>

        <p className="max-w-lg text-13 leading-relaxed text-textSecondary sm:text-sm xl:text-15">
          {HERO_CONTENT.description}
        </p>

        <div className="flex flex-wrap items-center gap-3.5 pt-1">
          <Button
            variant="primary"
            size="lg"
            href={HERO_CONTENT.primaryCta.href}
          >
            <span>{HERO_CONTENT.primaryCta.label}</span>
            <LuArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <Button
            variant="secondary"
            size="lg"
            href={HERO_CONTENT.secondaryCta.href}
          >
            <LuPlay className="h-4 w-4 text-accentBlue" aria-hidden="true" />
            <span>{HERO_CONTENT.secondaryCta.label}</span>
          </Button>
        </div>

        {/* Beside the globe (768–1023px) the column is too narrow for one line, so that size uses the full-width copy below. */}
        <div className="md:hidden lg:block">
          <HeroTrustStrip />
        </div>
      </div>

      <div className="hidden md:order-3 md:block md:basis-full lg:hidden">
        <HeroTrustStrip className="pt-0" />
      </div>

      <div className="relative z-20 w-full max-w-md self-center md:order-4 md:max-w-none md:basis-full lg:basis-auto lg:w-9/25 lg:min-w-72 lg:shrink-0 lg:self-end 2xl:w-104">
        <LiveIntelligencePulse className="md:mx-auto md:max-w-md lg:mx-0 lg:max-w-none" />
      </div>
    </div>
  );
}
