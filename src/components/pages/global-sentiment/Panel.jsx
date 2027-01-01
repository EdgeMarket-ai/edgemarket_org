import Link from "next/link";
import { LuArrowRight, LuInfo } from "react-icons/lu";

export const PANEL_CLASS =
  "rounded-xl border border-[#1c4f9c] bg-[#071230] shadow-[0_0_12px_rgba(30,120,255,0.22)]";

/** Bordered card with a title, info icon and optional right-side action. */
export default function Panel({ title, linkLabel, href = "#", action, className = "", children }) {
  return (
    <section className={`${PANEL_CLASS} flex min-w-0 flex-col p-3 sm:p-4 ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          {title}
          <LuInfo aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#9fb3d9]" />
        </h2>
        {linkLabel && (
          <Link href={href} className="flex shrink-0 items-center gap-1 text-xs text-[#38bdf8] hover:underline">
            {linkLabel} <LuArrowRight aria-hidden="true" />
          </Link>
        )}
        {action}
      </div>
      {children}
    </section>
  );
}
