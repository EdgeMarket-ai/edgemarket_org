import Link from "next/link";
import { LuChevronRight, LuGlobe } from "react-icons/lu";
import { GLOBAL_SENTIMENT_HEADER as HEADER } from "@/constants/globalSentiment";
import { Icon } from "./icons";
import { GLOBE_DOTS } from "./mapPaths";

function Globe() {
  return (
    <svg viewBox="-20 0 240 200" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="gs-globe" x1="0" x2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#d946ef" />
        </linearGradient>
        <radialGradient id="gs-glow">
          <stop offset="0.7" stopColor="#2563eb" stopOpacity="0.05" />
          <stop offset="0.93" stopColor="#3b82f6" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="104" fill="url(#gs-glow)" />
      <path d={GLOBE_DOTS} stroke="url(#gs-globe)" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="100" cy="112" rx="118" ry="34" fill="none" stroke="url(#gs-globe)" strokeOpacity="0.6" transform="rotate(-12 100 112)" />
    </svg>
  );
}

export default function GlobalSentimentHeader() {
  return (
    <header className="relative">
      <div className="pointer-events-none absolute -top-4 right-0 hidden h-44 w-56 md:block xl:h-52 xl:w-80">
        <Globe />
      </div>

      <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-textSecondary">
        {HEADER.breadcrumb.map((item, i) => (
          <span key={item.label} className="flex items-center gap-2">
            {i > 0 && <LuChevronRight aria-hidden="true" />}
            {item.href ? <Link href={item.href} className="hover:text-textPrimary">{item.label}</Link> : <span>{item.label}</span>}
          </span>
        ))}
      </nav>

      <div className="relative md:max-w-[calc(100%-14rem)] xl:max-w-[calc(100%-20rem)]">
        <p className="flex items-center gap-2 text-sm font-bold uppercase text-accentCyan">
          <LuGlobe aria-hidden="true" className="h-5 w-5" />
          {HEADER.eyebrow}
        </p>
        <h1 className="font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">{HEADER.title}</h1>
        <p className="mt-1 max-w-xl text-sm text-textSecondary">{HEADER.subtitle}</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {HEADER.features.map((f) => (
            <li key={f.label} className="flex items-center gap-2 text-xs text-textPrimary">
              <span className="grid h-6 w-6 place-items-center rounded-full" style={{ background: `${f.color}2e`, color: f.color }}>
                <Icon name={f.icon} className="h-3.5 w-3.5" />
              </span>
              {f.label}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
