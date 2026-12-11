import Image from "next/image";
import { illustrationSrc } from "@/constants/illustrations";

/**
 * Glowing glass-orb illustration from /public/images/illustrations.
 * The artwork carries its own halo, so the box should be a little larger than the old icon chip
 * it replaces (the orb fills ~70% of the square).
 *
 * name: illustration concept (see ILLUSTRATION_NAMES); tone: accent tone of the variant.
 * glyph: use the icon-only variant (the neon symbol without its orb) where one ships.
 * Decorative by default — pass `alt` when the image carries meaning on its own.
 */
export default function Illustration({ name, tone = "blue", glyph = false, size = 56, alt = "", className = "" }) {
  if (!name) return null;

  return (
    <Image
      src={illustrationSrc(name, tone, glyph)}
      alt={alt}
      width={size}
      height={size}
      draggable={false}
      aria-hidden={alt ? undefined : true}
      className={`pointer-events-none shrink-0 select-none ${className}`}
    />
  );
}
