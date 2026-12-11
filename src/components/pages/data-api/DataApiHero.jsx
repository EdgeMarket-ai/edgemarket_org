import Image from "next/image";
import { LuArrowRight } from "react-icons/lu";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Button from "@/components/common/Button";
import { DATA_API_HERO, DATA_API_HERO_ACTIONS } from "@/constants/dataApi";

/**
 * Data API intro: breadcrumb, title, tagline and buttons (PageHero's type sizes, starting at the top, with a
 * little more air between the groups) and the chip artwork on the right.
 *
 * The artwork keeps the mock's scale relative to the copy (the chip about 1.5× the title's width, so the
 * image is up to 680px wide at its natural aspect ratio) and hangs below the buttons. It sits on the right,
 * held in a little from the edge on wide screens. On narrower screens its empty left edge tucks
 * under the copy column; every side fades into the page (edge-art-fade), so it never shows behind the text.
 * Hidden below md, where there is no room beside the copy.
 */
export default function DataApiHero() {
  const { breadcrumbs, title, tagline, image } = DATA_API_HERO;
  const { primary, secondary } = DATA_API_HERO_ACTIONS;

  return (
    <section aria-labelledby="data-api-title" className="relative flex justify-between md:min-h-64">
      <div className="relative z-10 max-w-xl shrink-0">
        <Breadcrumbs items={breadcrumbs} />
        <h1
          id="data-api-title"
          className="mt-8 font-fontPrimary text-4xl font-semibold text-textPrimary sm:text-5xl"
        >
          {title}
        </h1>
        <p className="mt-4 max-w-[17em] text-base text-balance text-textPrimary md:text-xl">{tagline}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={primary.href} size="lg">
            <span>{primary.label}</span>
            <LuArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href={secondary.href} variant="secondary" size="lg">
            {secondary.label}
          </Button>
        </div>
      </div>

      <div aria-hidden="true" className="relative hidden max-w-170 min-w-0 flex-1 md:-ml-12 md:block xl:mr-8 2xl:mr-14">
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          preload
          draggable={false}
          sizes="(min-width: 768px) 680px, 1px"
          className="edge-art-fade pointer-events-none absolute top-0 right-0 h-auto w-full select-none"
        />
      </div>
    </section>
  );
}
