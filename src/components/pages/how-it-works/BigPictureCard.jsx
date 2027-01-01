import { Fragment } from "react";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import { BIG_PICTURE as DATA } from "@/constants/howItWorks";
import { HowItWorksIcon } from "./icons";

/**
 * The Big Picture architecture diagram: Global Community -> EdgeMarket Intelligence Layer -> Trusted Intelligence.
 */
export default function BigPictureCard() {
  return (
    <Card className="p-4 sm:p-5">
      <h2 className="text-base font-bold text-textPrimary sm:text-lg">{DATA.title}</h2>
      <p className="mt-1 max-w-3xl text-xs text-textSecondary sm:text-sm">{DATA.subtitle}</p>

      <div className="mt-4 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {DATA.nodes.map((node, idx) => (
          <Fragment key={node.id}>
            <Card
              variant="neon"
              tone={node.tone}
              size="md"
              className={`flex flex-col justify-center ${
                node.featured ? "lg:flex-[1.35]" : "lg:flex-1"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                  style={{ backgroundColor: `${node.color}24`, color: node.color }}
                >
                  <HowItWorksIcon name={node.icon} className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-fontPrimary text-base font-bold text-textPrimary">
                    {node.title}
                  </h3>
                  <p className="text-xs font-medium text-textSecondary">{node.subtitle}</p>
                </div>
              </div>

              {node.footer && (
                <p className="mt-2.5 border-t border-borderPrimary/70 pt-2 text-center text-[11px] font-medium text-textSecondary">
                  {node.footer}
                </p>
              )}
            </Card>

            {idx < DATA.nodes.length - 1 && (
              <LuArrowRight
                aria-hidden="true"
                className="mx-auto h-5 w-5 shrink-0 rotate-90 text-accentCyan lg:mx-0 lg:rotate-0"
              />
            )}
          </Fragment>
        ))}
      </div>
    </Card>
  );
}
