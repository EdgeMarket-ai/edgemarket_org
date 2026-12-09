import { LuArrowRight } from "react-icons/lu";
import Button from "@/components/common/Button";
import { DottedWave } from "@/components/svg/DottedWave";

/**
 * Full-width call-to-action banner with a decorative dotted wave and an optional leading icon.
 */
export default function CtaBanner({ title, description, ctaLabel, href, icon, className = "" }) {
  return (
    <div className={`edge-banner-surface relative overflow-hidden rounded-xl px-6 py-6 ${className}`}>
      <DottedWave className="pointer-events-none absolute inset-y-0 right-0 h-full w-2/3 opacity-90" />

      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          {icon && <div className="shrink-0">{icon}</div>}
          <div>
            <h2 className="font-fontPrimary text-xl font-semibold text-textPrimary">{title}</h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-textSecondary">
              {description}
            </p>
          </div>
        </div>
        <Button
          href={href}
          size="lg"
          className="h-11 shrink-0 self-start px-6 text-sm font-semibold shadow-lg shadow-actionPrimary/30"
        >
          <span>{ctaLabel}</span>
          <LuArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
