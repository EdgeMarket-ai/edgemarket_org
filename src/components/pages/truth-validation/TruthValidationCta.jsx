import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import { TRUTH_CTA as CTA } from "@/constants/truthValidation";
import { TruthIcon } from "./icons";

/**
 * Bottom CTA banner inviting users to explore validated on-chain data.
 */
export default function TruthValidationCta() {
  return (
    <Card variant="neon" tone="purple" size="md" className="relative flex flex-wrap items-center gap-4 overflow-hidden">
      <svg
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-24 top-0 h-full w-1/2 opacity-35"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${100 + i * 4}C150 ${95 - i * 2} 250 ${20 + i * 7} 400 ${i * 6}`}
            fill="none"
            stroke="#a855f7"
            strokeWidth="1"
            strokeDasharray="1 4"
          />
        ))}
      </svg>

      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-accentCyan/35 bg-accentCyan/15 text-accentCyan">
        <TruthIcon name="database" className="h-8 w-8" />
      </span>

      <div className="relative min-w-52 flex-1">
        <h2 className="text-lg font-bold text-textPrimary sm:text-xl">{CTA.title}</h2>
        <p className="mt-1 max-w-xl text-xs text-textSecondary sm:text-sm">{CTA.description}</p>
      </div>

      <Link
        href={CTA.href}
        className="edge-btn-primary relative flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold"
      >
        {CTA.buttonLabel}
        <LuArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </Card>
  );
}
