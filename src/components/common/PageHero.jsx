import Image from "next/image";
import Breadcrumbs from "@/components/common/Breadcrumbs";

/**
 * Dashboard page intro: breadcrumb, title, tagline and description beside a glowing hero image.
 *
 * image: { src, width, height } — dark-background artwork; it is edge-faded and blended in.
 * imageClassName sets the image box width per breakpoint (hidden on phones).
 */
export default function PageHero({
  breadcrumbs = [],
  title,
  tagline,
  description,
  image,
  imageClassName = "w-44 md:w-52 xl:w-60",
  imageSizes = "(min-width: 1280px) 240px, 208px",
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
          className={`pointer-events-none -my-6 hidden shrink-0 select-none sm:block xl:mr-8 ${imageClassName}`}
        >
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            preload
            sizes={imageSizes}
            className="edge-glow-image edge-glow-centered h-auto w-full"
          />
        </div>
      )}
    </div>
  );
}
