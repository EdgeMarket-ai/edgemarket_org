import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { TONES } from "@/constants/tones";

/**
 * Inline text link with a trailing arrow, tinted by accent tone.
 */
export default function ArrowLink({ href, children, tone = "blue", className = "" }) {
  const t = TONES[tone] || TONES.blue;
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-13 font-medium transition-colors ${t.text} ${t.hoverText} ${className}`}
    >
      <span>{children}</span>
      <LuArrowRight
        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
