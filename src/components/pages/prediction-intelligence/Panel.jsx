import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";

/** Card with a title row and optional right-side link or action. */
export default function Panel({ title, linkLabel, href = "#", action, tone = "blue", className = "", children }) {
  return (
    <div className={`flex min-w-0 flex-col [&>*]:flex-1 ${className}`}>
      <Card variant="default" tone={tone} className="flex flex-col p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-textPrimary">{title}</h2>
          {linkLabel && (
            <Link href={href} className="flex items-center gap-1 text-xs text-accentCyan hover:underline">
              {linkLabel} <LuArrowRight aria-hidden="true" />
            </Link>
          )}
          {action}
        </div>
        {children}
      </Card>
    </div>
  );
}
