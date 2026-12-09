import Image from "next/image";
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
 * image: { src, width, height } — artwork on a transparent background, shown as it is.
 * imageClassName sets the image box width per breakpoint.
 * imageFrom is the breakpoint it first appears at ("sm" | "md" | "lg"); it is hidden below that.
 */
export default function PageHero({
  breadcrumbs = [],
  title,
  tagline,
  description,
  image,
  imageClassName = "w-48 md:w-56 xl:w-64",
  imageSizes = "(min-width: 1280px) 256px, 224px",
  imageFrom = "sm",
}) {
  return (
    <div className="relative flex items-center justify-between gap-6">
      <div className="relative z-10 max-w-xl">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="mt-4 font-fontPrimary text-3xl font-semibold text-textPrimary sm:text-4xl">
          {title}
        </h1>
        {tagline && <p className="mt-2 text-base text-textPrimary sm:text-lg">{tagline}</p>}
        {description && (
          <p className="mt-4 max-w-lg text-13 leading-relaxed text-textSecondary">{description}</p>
        )}
      </div>

      {image && (
        <div
          aria-hidden="true"
          className={`pointer-events-none shrink-0 -translate-y-4 select-none xl:mr-16 2xl:mr-28 ${SHOW_FROM[imageFrom] || SHOW_FROM.sm} ${imageClassName}`}
        >
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            preload
            sizes={imageSizes}
            className="h-auto w-full"
          />
        </div>
      )}
    </div>
  );
}
