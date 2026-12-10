import Image from "next/image";
import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import Breadcrumbs from "@/components/common/Breadcrumbs";

/** Full literals so Tailwind can detect them. */
const SHOW_FROM = {
  sm: "hidden sm:block",
  md: "hidden md:block",
  lg: "hidden lg:block",
};

/**
 * Dashboard page intro: breadcrumb, title, tagline and description beside a hero image.
 *
 * image: { src, width, height } — artwork on a transparent background, contained inside a uniform box.
 * imageClassName sets the image box width and height per breakpoint so all pages stay aligned.
 * imageFrom is the breakpoint it first appears at ("sm" | "md" | "lg"); it is hidden below that.
 * children render under the copy (e.g. a status badge).
 * backLink: { label, href } — optional "← back" link between the breadcrumb and the title (for sub-pages).
 * art: a decorative element (e.g. an SVG component) shown in the image box instead of `image`.
 */
export default function PageHero({
  breadcrumbs = [],
  title,
  tagline,
  description,
  children,
  image,
  imageClassName = "w-52 h-36 md:w-64 md:h-40 xl:w-80 xl:h-44 2xl:w-96 2xl:h-48",
  imageSizes = "(min-width: 1536px) 384px, (min-width: 1280px) 320px, (min-width: 768px) 256px, 208px",
  imageFrom = "sm",
  backLink,
  art,
}) {
  return (
    <div className="relative flex items-start justify-between gap-6">
      <div className="relative z-10 max-w-xl">
        <Breadcrumbs items={breadcrumbs} />
        {backLink && (
          <Link
            href={backLink.href}
            className="group mt-3 inline-flex items-center gap-2 text-13 font-medium text-accentBlue transition-colors hover:text-accentCyan"
          >
            <LuArrowLeft
              className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            {backLink.label}
          </Link>
        )}
        <h1 className="mt-3 font-fontPrimary text-4xl font-semibold text-textPrimary sm:text-5xl">
          {title}
        </h1>
        {tagline && <p className="mt-2 text-base text-textPrimary md:text-xl">{tagline}</p>}
        {description && (
          <p className="mt-3 max-w-lg text-13 leading-relaxed text-textSecondary">{description}</p>
        )}
        {children && <div className="mt-4">{children}</div>}
      </div>

      {(art || image) && (
        <div
          aria-hidden="true"
          className={`edge-art-glow pointer-events-none shrink-0 select-none xl:mr-16 2xl:mr-28 ${SHOW_FROM[imageFrom] || SHOW_FROM.sm} ${imageClassName}`}
        >
          {art || (
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              preload
              sizes={imageSizes}
              className="h-full w-full object-contain"
            />
          )}
        </div>
      )}
    </div>
  );
}
