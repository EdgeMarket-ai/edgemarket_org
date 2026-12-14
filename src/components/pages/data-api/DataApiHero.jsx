import Image from "next/image";
import { LuArrowLeft } from "react-icons/lu";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Button from "@/components/common/Button";

/**
 * Intro for the Data API pages: breadcrumb, optional "← back" button, title (with an optional leading icon),
 * tagline and the page's buttons (`children`), with the page artwork on the right.
 *
 * Copy uses PageHero's type sizes, starts at the top and has a little more air between the groups.
 * The artwork sits on the right, held in a little from the edge on wide screens, and at full size runs from the
 * top of the hero down past the buttons. When there is less room it shrinks, and once it is shorter than the
 * copy it is centred on the copy, with equal space above and below. Every side fades into the page
 * (edge-art-fade). Hidden below md, where there is no room beside the copy.
 *
 * image:         { src, width, height } — artwork on its own dark backdrop.
 * imageMaxWidth: the artwork's full-size width in px; the default suits the wide Data API chip, taller artwork
 *                passes a smaller width so every page's artwork is about as tall.
 * imageTuck:     let the artwork's left edge slide under the copy column on narrower screens. Only for artwork
 *                whose left edge is empty backdrop (the Data API chip); otherwise it keeps a gap from the copy.
 * contained:     dataset pages (Forecasts, Validated outcomes, …): the hero grows to the artwork's height instead
 *                of letting it hang below, so the next section keeps its gap. The copy stays at the top.
 * backLink:      { label, href } — outlined "← back" button between the breadcrumb and the title.
 * titleIcon:     element shown before the title text.
 */
export default function DataApiHero({
  titleId,
  breadcrumbs = [],
  backLink,
  title,
  titleIcon,
  tagline,
  image,
  imageMaxWidth = 680,
  imageTuck = true,
  contained = false,
  children,
}) {
  return (
    <section aria-labelledby={titleId} className="relative flex justify-between md:min-h-64">
      <div className={`relative z-10 max-w-xl shrink-0 ${contained ? "self-start" : ""}`}>
        <Breadcrumbs items={breadcrumbs} />
        {backLink && (
          <Button href={backLink.href} variant="secondary" size="sm" className="mt-5">
            <LuArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backLink.label}</span>
          </Button>
        )}
        <h1
          id={titleId}
          className={`flex items-center gap-3 font-fontPrimary text-4xl font-semibold text-textPrimary sm:text-5xl ${backLink ? "mt-6" : "mt-8"
            }`}
        >
          {titleIcon}
          {title}
        </h1>
        <p className="mt-4 max-w-[22em] text-base text-balance text-textPrimary md:text-xl">{tagline}</p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>

      <div
        aria-hidden="true"
        style={{ maxWidth: imageMaxWidth }}
        className={`relative hidden min-w-0 flex-1 md:block ${contained ? "self-center" : ""} xl:mr-8 2xl:mr-14 ${imageTuck ? "md:-ml-12" : "md:ml-6"}`}
      >
        {contained ? (
          // In the layout: the hero is as tall as the taller of copy and artwork. The negative bottom margin (a % of
          // the image's width ≈ its faded bottom edge) keeps that faded strip from adding empty space below it.
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            preload
            draggable={false}
            sizes={`(min-width: 768px) ${imageMaxWidth}px, 1px`}
            className="edge-art-fade pointer-events-none -mb-[7%] block h-auto w-full select-none"
          />
        ) : (
          // At least as tall as the copy: a shorter image is centred on it, a taller one starts at the top.
          <div className="absolute inset-x-0 top-0 flex min-h-full items-center">
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              preload
              draggable={false}
              sizes={`(min-width: 768px) ${imageMaxWidth}px, 1px`}
              className="edge-art-fade pointer-events-none h-auto w-full select-none"
            />
          </div>
        )}
      </div>
    </section>
  );
}
