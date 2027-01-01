import { LuCircleCheck, LuInfinity, LuLayers } from "react-icons/lu";
import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { VERIFIABLE_STRIP } from "@/constants/home";

const PILLAR_ICONS = {
  check: LuCircleCheck,
  layers: LuLayers,
  infinity: LuInfinity,
};

/**
 * Trust banner with a glowing cube illustration and on-chain verification pillars.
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
          {VERIFIABLE_STRIP.stats.map((stat) => {
            const Icon = PILLAR_ICONS[stat.icon] || LuCircleCheck;
            return (
              <div key={stat.id} className="flex flex-col items-center px-4 text-center first:pl-0 last:pr-0 sm:px-6">
                <dd
                  className="order-1 grid h-9 w-9 place-items-center rounded-full"
                  style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </dd>
                <dt className="order-2 mt-2 text-xs leading-tight text-textSecondary">
                  {stat.labelLines ? (
                    <>
                      {stat.labelLines[0]}
                      <br />
                      {stat.labelLines[1]}
                    </>
                  ) : (
                    stat.label
                  )}
                </dt>
              </div>
            );
          })}
        </dl>
      </Card>
    </section>
  );
}
