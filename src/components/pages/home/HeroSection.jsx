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
    <div className="relative flex flex-col gap-10 xl:min-h-96 xl:flex-row xl:items-center xl:justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto w-3/4 max-w-60 select-none sm:w-2/3 sm:max-w-xs md:max-w-sm lg:max-w-md xl:absolute xl:top-1/2 xl:right-0 xl:z-0 xl:mx-0 xl:w-1/2 xl:max-w-xl xl:-translate-y-1/2 2xl:w-7/12 2xl:max-w-2xl"
      >
        <Image
          src={HERO_CONTENT.globeImage}
          alt={HERO_CONTENT.globeAlt}
          width={1278}
          height={1231}
          preload
          sizes="(min-width: 1536px) 672px, (min-width: 1280px) 576px, (min-width: 1024px) 448px, 384px"
          className="h-auto w-full object-contain"
        />
      </div>

      <div className="relative z-10 max-w-xl space-y-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-px w-6 shrink-0 bg-accentCyan/70"
          />
          <p className="text-11 font-semibold uppercase tracking-widest text-accentCyan">
            {HERO_CONTENT.eyebrow}
          </p>
        </div>

        <h1 className="font-fontPrimary text-2xl font-bold leading-tight tracking-tight text-textPrimary sm:text-3xl md:text-4xl xl:text-44 2xl:text-52">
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

        <HeroTrustStrip />
      </div>

      <div className="relative z-20 w-full max-w-md self-center xl:w-96 xl:shrink-0 xl:self-end 2xl:w-104">
        <LiveIntelligencePulse />
      </div>
    </div>
  );
}
