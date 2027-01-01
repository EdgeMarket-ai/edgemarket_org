import Image from "next/image";
import { LuArrowRight, LuPlay } from "react-icons/lu";
import Button from "@/components/common/Button";
import { HERO_CONTENT } from "@/constants/home";
import HeroTrustStrip from "./HeroTrustStrip";

/**
 * Primary home hero section featuring headline copy, CTAs, layered network globe, and trust strip.
 */
export default function HeroSection() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <div className="relative flex flex-col items-center gap-8 md:flex-row md:justify-between lg:gap-10">
        <div className="relative z-10 max-w-xl space-y-4 md:min-w-0 md:flex-1">
          <p className="text-11 font-semibold uppercase tracking-widest text-accentCyan">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="font-fontPrimary text-3xl font-bold leading-tight tracking-tight text-textPrimary sm:text-4xl lg:text-44 2xl:text-52">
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
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative mx-auto w-3/4 max-w-xs select-none sm:max-w-sm md:mx-0 md:w-5/12 md:max-w-md lg:w-1/2 lg:max-w-lg xl:max-w-xl"
        >
          <Image
            src={HERO_CONTENT.globeImage}
            alt={HERO_CONTENT.globeAlt}
            width={1278}
            height={1231}
            priority
            sizes="(min-width: 1280px) 576px, (min-width: 1024px) 512px, (min-width: 768px) 384px, 320px"
            className="edge-glow-image edge-glow-centered h-auto w-full object-contain"
          />
        </div>
      </div>

      <HeroTrustStrip className="pt-2" />
    </div>
  );
}
