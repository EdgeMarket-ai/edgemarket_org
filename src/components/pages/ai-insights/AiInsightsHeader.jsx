import Image from "next/image";
import Link from "next/link";
import { LuChartColumn } from "react-icons/lu";
import { AI_HEADER } from "@/constants/aiInsights";

export default function AiInsightsHeader({
  subPageLabel,
  title = AI_HEADER.title,
  subtitle = AI_HEADER.subtitle,
  imageSrc = AI_HEADER.image,
}) {
  return (
    <header className="relative flex items-start justify-between gap-6">
      <div className="relative z-10 min-w-0 flex-1 md:max-w-[60%]">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-textSecondary">
          <Link href={AI_HEADER.breadcrumb[0].href} className="hover:text-textPrimary">
            {AI_HEADER.breadcrumb[0].label}
          </Link>
          <span aria-hidden="true">{subPageLabel ? ">" : "/"}</span>
          {subPageLabel ? (
            <>
              <span>{AI_HEADER.breadcrumb[1].label}</span>
              <span aria-hidden="true">&gt;</span>
              <span className="text-textPrimary">{subPageLabel}</span>
            </>
          ) : (
            <span>{AI_HEADER.breadcrumb[1].label}</span>
          )}
        </nav>

        <p className="flex items-center gap-2 text-sm font-bold uppercase text-accentCyan">
          <LuChartColumn aria-hidden="true" className="h-5 w-5" />
          {AI_HEADER.eyebrow}
        </p>
        <h1 className="font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">
          {title}
        </h1>
        <p className="mt-1 max-w-xl text-sm text-textSecondary">{subtitle}</p>
      </div>

      <div
        aria-hidden="true"
        className="edge-art-glow pointer-events-none hidden shrink-0 select-none md:block md:h-56 md:w-96 xl:h-64 xl:w-[42rem]"
      >
        <Image
          src={imageSrc}
          alt=""
          width={1200}
          height={450}
          priority
          className="edge-glow-image edge-glow-centered h-full w-full object-contain"
        />
      </div>
    </header>
  );
}
