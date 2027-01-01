import Link from "next/link";
import { LuArrowRight, LuDatabase } from "react-icons/lu";
import Card from "@/components/common/Card";
import { LIQUIDITY_CTA as CTA } from "@/constants/predictionIntelligence";

export default function LiquidityCta() {
  return (
    <Card variant="neon" tone="purple" className="p-4">
      <div className="flex flex-wrap items-center gap-4">
        <LuDatabase aria-hidden="true" className="h-16 w-16 shrink-0 text-accentPurple" strokeWidth={1.5} />
        <div className="min-w-52 flex-1">
          <h2 className="text-xl font-bold text-textPrimary">{CTA.title}</h2>
          <p className="max-w-xl text-sm text-textSecondary">{CTA.text}</p>
        </div>
        <Link href={CTA.href} className="edge-btn-primary inline-flex items-center gap-2">
          {CTA.button} <LuArrowRight aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
