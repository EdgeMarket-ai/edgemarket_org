import Link from "next/link";
import { LuArrowRight, LuInfo } from "react-icons/lu";
import Card from "@/components/common/Card";

export const PANEL_CLASS =
  "rounded-xl border border-borderPrimary bg-bgSecondary/70";

/** Bordered card with a title, info icon and optional right-side action. */
export default function Panel({ title, linkLabel, href = "#", action, className = "", children }) {
  return (
    <Card className={`flex min-w-0 flex-col p-3 sm:p-4 ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
          {title}
          <LuInfo aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-textSecondary" />
        </h2>
        {linkLabel && (
          <Link href={href} className="flex shrink-0 items-center gap-1 text-xs text-accentCyan hover:underline">
            {linkLabel} <LuArrowRight aria-hidden="true" />
          </Link>
        )}
        {action}
      </div>
      {children}
    </Card>
  );
}
