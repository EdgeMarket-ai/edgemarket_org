import Link from "next/link";
import { LuArrowRight, LuBrain } from "react-icons/lu";
import Card from "@/components/common/Card";
import { AI_SUMMARY } from "@/constants/aiInsights";

export default function AiSummary() {
  return (
    <Card variant="neon" tone="purple" size="md" className="flex flex-wrap items-center gap-4">
      <LuBrain aria-hidden="true" className="h-14 w-14 shrink-0 text-accentPurple drop-shadow-[0_0_10px_rgba(168,85,247,0.45)]" />
      <div className="min-w-52 flex-1">
        <h2 className="text-lg font-bold text-textPrimary">{AI_SUMMARY.title}</h2>
        <p className="max-w-2xl text-xs text-textSecondary">{AI_SUMMARY.text}</p>
      </div>
      <Link href={AI_SUMMARY.href} className="edge-btn-primary flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold">
        {AI_SUMMARY.button} <LuArrowRight aria-hidden="true" />
      </Link>
    </Card>
  );
}
