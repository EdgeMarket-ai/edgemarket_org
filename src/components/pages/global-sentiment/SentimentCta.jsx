import Link from "next/link";
import { LuArrowRight, LuBrain } from "react-icons/lu";
import { SENTIMENT_CTA as CTA } from "@/constants/globalSentiment";

export default function SentimentCta() {
  return (
    <section className="relative flex flex-wrap items-center gap-4 overflow-hidden rounded-xl border border-[#8b3dff] bg-gradient-to-r from-[#1b0f4a] via-[#0a1440] to-[#2a0f5c] p-4 shadow-[0_0_16px_rgba(139,61,255,0.4)]">
      <svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute right-24 top-0 h-full w-1/2 opacity-50">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M0 ${100 + i * 4}C150 ${95 - i * 2} 250 ${20 + i * 7} 400 ${i * 6}`} fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="1 4" />
        ))}
      </svg>
      <LuBrain aria-hidden="true" className="h-16 w-16 shrink-0 text-[#d26bff] drop-shadow-[0_0_10px_#a855f7]" />
      <div className="relative min-w-52 flex-1">
        <h2 className="text-xl font-bold text-white">{CTA.title}</h2>
        <p className="max-w-md text-sm text-[#dbe5fa]">{CTA.text}</p>
      </div>
      <Link href={CTA.href} className="relative flex items-center gap-2 rounded-lg bg-[#1466ff] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#2f7bff]">
        {CTA.button} <LuArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
