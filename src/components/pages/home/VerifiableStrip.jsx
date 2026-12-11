import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { VERIFIABLE_STRIP } from "@/constants/home";

/**
 * Trust banner with a glowing cube illustration and on-chain statistics.
 */
export default function VerifiableStrip() {
  return (
    <section className="px-6 py-2 sm:px-8 lg:px-12">
      <Card
        size="lg"
        variant="featured"
        className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between"
      >
        <div className="flex items-center gap-5">
          <Illustration name="cube" size={88} className="-m-3 h-22 w-22" />
          <div>
            <h2 className="font-fontPrimary text-lg font-semibold text-textPrimary">
              {VERIFIABLE_STRIP.title}
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-textSecondary">
              {VERIFIABLE_STRIP.description}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-borderPrimary">
          {VERIFIABLE_STRIP.stats.map((stat) => (
            <div key={stat.id} className="flex flex-col px-4 first:pl-0 last:pr-0 sm:px-6">
              <dt className="order-2 mt-1 text-xs text-textSecondary leading-tight">
                <span className="sm:hidden">
                  {stat.labelMobile ? stat.labelMobile[0] : stat.label}
                  <br />
                  {stat.labelMobile ? stat.labelMobile[1] : ''}
                </span>
                <span className="hidden sm:inline whitespace-nowrap">{stat.label}</span>
              </dt>
              <dd
                className={`edge-text-glow order-1 font-fontPrimary font-semibold text-accentBlue ${
                  stat.icon === "infinity" ? "text-3xl leading-8" : "text-2xl"
                }`}
              >
                {stat.icon === "infinity" ? <span aria-label="Infinite">{stat.value}</span> : stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  );
}
