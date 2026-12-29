import Link from "next/link";
import { LuArrowRight, LuBrain } from "react-icons/lu";
import Card from "@/components/common/Card";
import { SENTIMENT_CTA as CTA } from "@/constants/globalSentiment";

export default function SentimentCta() {
  return (
    <Card variant="neon" tone="purple" size="md" className="relative flex flex-wrap items-center gap-4 overflow-hidden">
      <svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute right-24 top-0 h-full w-1/2 opacity-40">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M0 ${100 + i * 4}C150 ${95 - i * 2} 250 ${20 + i * 7} 400 ${i * 6}`} fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="1 4" />
        ))}
      </svg>
      <LuBrain aria-hidden="true" className="h-16 w-16 shrink-0 text-accentPurple drop-shadow-[0_0_10px_rgba(168,85,247,0.45)]" />
      <div className="relative min-w-52 flex-1">
        <h2 className="text-xl font-bold text-textPrimary">{CTA.title}</h2>
        <p className="max-w-md text-sm text-textSecondary">{CTA.text}</p>
      </div>
      <Link href={CTA.href} className="edge-btn-primary relative flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold">
        {CTA.button} <LuArrowRight aria-hidden="true" />
      </Link>
    </Card>
  );
}
