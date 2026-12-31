import Image from "next/image";
import { HOW_IT_WORKS_HERO as HERO } from "@/constants/howItWorks";
import { HowItWorksIcon } from "./icons";

/**
 * How EdgeMarket Works hero header with 4 feature pills and 50%-enlarged globe artwork.
 */
export default function HowItWorksHeader() {
  return (
    <header className="relative flex items-start justify-between gap-6">
      <div className="relative z-10 min-w-0 flex-1 md:max-w-[60%]">
        <p className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-accentCyan">
          <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-accentCyan" />
          {HERO.eyebrow}
        </p>

        <h1 className="mt-2 font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">
          {HERO.title}
        </h1>

        <p className="mt-2 max-w-xl text-sm text-textSecondary">
          {HERO.subtitle}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {HERO.features.map((f) => (
            <li key={f.label} className="flex items-center gap-2 text-xs font-medium text-textPrimary">
              <span
                className="grid h-6 w-6 place-items-center rounded-full"
                style={{ backgroundColor: `${f.color}24`, color: f.color }}
              >
                <HowItWorksIcon name={f.icon} className="h-3.5 w-3.5" />
              </span>
              {f.label}
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden="true"
        className="edge-art-glow pointer-events-none hidden shrink-0 select-none md:block md:h-56 md:w-96 xl:h-64 xl:w-[30rem]"
      >
        <Image
          src={HERO.image.src}
          alt=""
          width={HERO.image.width}
          height={HERO.image.height}
          priority
          className="edge-glow-image edge-glow-centered h-full w-full object-contain"
        />
      </div>
    </header>
  );
}
