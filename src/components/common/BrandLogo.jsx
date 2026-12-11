import Link from "next/link";
import { GiBrain } from "react-icons/gi";
import { BRAND_CONFIG } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";

/**
 * Reusable EdgeMarket brand mark and wordmark matching the orange neural-emblem design.
 */
export default function BrandLogo({
  href = ROUTES.HOME,
  showDomain = true,
  onClick,
  className = "",
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 group ${className}`}
    >
      <span className="edge-orb-glow flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accentOrange/70 bg-accentOrange/15 text-accentOrange ring-2 ring-accentOrange/20 transition-transform duration-150 group-hover:scale-105">
        <GiBrain className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="font-fontPrimary text-base font-bold leading-tight text-textPrimary">
          {BRAND_CONFIG.name}
        </span>
        {showDomain && (
          <span className="font-fontMono text-11 font-medium uppercase tracking-wider text-textPlaceholder">
            {BRAND_CONFIG.domain}
          </span>
        )}
      </span>
    </Link>
  );
}
