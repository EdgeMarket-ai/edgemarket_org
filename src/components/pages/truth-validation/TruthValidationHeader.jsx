import Image from "next/image";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { TRUTH_HEADER } from "@/constants/truthValidation";
import { TruthIcon } from "./icons";

/**
 * Truth Validation hero header with breadcrumb, title, feature pills, and top-right shield/globe artwork.
 */
export default function TruthValidationHeader() {
  return (
    <header className="relative flex items-start justify-between gap-6">
      <div className="relative z-10 min-w-0 flex-1 md:max-w-[66%]">
        <Breadcrumbs items={TRUTH_HEADER.breadcrumb} />

        <p className="mt-3 flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-accentCyan">
          <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-accentCyan" />
          {TRUTH_HEADER.eyebrow}
        </p>

        <h1 className="mt-1 font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">
          {TRUTH_HEADER.title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-textSecondary">
          {TRUTH_HEADER.subtitle}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {TRUTH_HEADER.features.map((f) => (
            <li key={f.label} className="flex items-center gap-2 text-xs font-medium text-textPrimary">
              <span
                className="grid h-6 w-6 place-items-center rounded-full"
                style={{ backgroundColor: `${f.color}24`, color: f.color }}
              >
                <TruthIcon name={f.icon} className="h-3.5 w-3.5" />
              </span>
              {f.label}
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden="true"
        className="edge-art-glow pointer-events-none hidden shrink-0 select-none md:block md:h-56 md:w-96 xl:h-64 xl:w-[30rem]"
      >
        <Image
          src={TRUTH_HEADER.image.src}
          alt=""
          width={TRUTH_HEADER.image.width}
          height={TRUTH_HEADER.image.height}
          priority
          className="edge-glow-image edge-glow-centered h-full w-full object-contain"
        />
      </div>
    </header>
  );
}
