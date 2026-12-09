"use client";

import { usePathname } from "next/navigation";
import { LuArrowLeft, LuArrowRight, LuRocket } from "react-icons/lu";
import Button from "@/components/common/Button";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { DottedWave } from "@/components/svg/DottedWave";
import { COMING_SOON } from "@/constants/comingSoon";
import { PAGE_LABELS } from "@/constants/navigation";
import { TONES } from "@/constants/tones";

/**
 * Themed "this page is coming soon" screen. Reuse it anywhere a page isn't built yet.
 * The page name is looked up from the current route; pass `pageName` to override it.
 */
export default function ComingSoon({ pageName, className = "" }) {
  const pathname = usePathname();
  const name = pageName ?? PAGE_LABELS[pathname];

  return (
    <section
      className={`edge-hero-glow relative isolate flex min-h-96 flex-col items-center justify-center overflow-hidden px-6 py-20 text-center sm:py-28 ${className}`}
    >
      <DottedWave className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 w-full opacity-70" />
      <p
        aria-hidden="true"
        className="edge-text-gradient pointer-events-none absolute inset-0 -z-10 flex select-none items-center justify-center scale-125 font-fontPrimary text-9xl font-bold opacity-15 sm:scale-150 sm:opacity-20"
      >
        {COMING_SOON.ghostCode}
      </p>

      <span
        className={`edge-orb-glow flex h-20 w-20 items-center justify-center rounded-full ${TONES.blue.orb}`}
      >
        <LuRocket className="h-9 w-9" aria-hidden="true" />
      </span>

      <SectionEyebrow className="mt-6">{name || COMING_SOON.unknownEyebrow}</SectionEyebrow>

      <h1 className="mt-3 font-fontPrimary text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl">
        <span className="block">{COMING_SOON.titlePrimary}</span>
        <span className="edge-text-gradient block">{COMING_SOON.titleAccent}</span>
      </h1>

      <p className="mt-4 max-w-md text-13 leading-relaxed text-textSecondary sm:text-sm">
        {name ? COMING_SOON.knownDescription : COMING_SOON.unknownDescription}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <Button variant="primary" size="lg" href={COMING_SOON.primaryCta.href}>
          <LuArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{COMING_SOON.primaryCta.label}</span>
        </Button>
        <Button variant="secondary" size="lg" href={COMING_SOON.secondaryCta.href}>
          <span>{COMING_SOON.secondaryCta.label}</span>
          <LuArrowRight className="h-4 w-4 text-accentBlue" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
