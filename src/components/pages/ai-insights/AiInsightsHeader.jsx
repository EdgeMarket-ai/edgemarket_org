import Link from "next/link";
import { LuBrain, LuChartColumn } from "react-icons/lu";
import { AI_HEADER } from "@/constants/aiInsights";

function HeroArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -top-4 right-0 hidden h-44 w-1/2 md:block">
      <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${158 - i}C90 ${150 - i * 6} 130 ${70 + i * 5} 220 ${110 + i * 2}S340 ${60 + i * 7} 400 ${90 + i * 4}`}
            fill="none" stroke={i % 2 ? "#7c3aed" : "#1d9bf0"} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="absolute right-[12%] top-2 h-36 w-36 rounded-full bg-accentPurple/20 blur-3xl" />
      <LuBrain strokeWidth={0.8} className="absolute right-[10%] top-1 h-36 w-36 text-accentPurple/70 drop-shadow-[0_0_14px_rgba(124,58,237,0.45)]" />
    </div>
  );
}

export default function AiInsightsHeader() {
  return (
    <header className="relative">
      <HeroArt />
      <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-textSecondary">
        <Link href={AI_HEADER.breadcrumb[0].href} className="hover:text-textPrimary">{AI_HEADER.breadcrumb[0].label}</Link>
        <span aria-hidden="true">/</span>
        <span>{AI_HEADER.breadcrumb[1].label}</span>
      </nav>
      <div className="relative md:max-w-[60%]">
        <p className="flex items-center gap-2 text-sm font-bold uppercase text-accentCyan">
          <LuChartColumn aria-hidden="true" className="h-5 w-5" />
          {AI_HEADER.eyebrow}
        </p>
        <h1 className="font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">{AI_HEADER.title}</h1>
        <p className="mt-1 max-w-xl text-sm text-textSecondary">{AI_HEADER.subtitle}</p>
      </div>
    </header>
  );
}
