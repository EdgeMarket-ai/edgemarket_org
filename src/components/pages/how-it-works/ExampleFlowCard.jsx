import { Fragment } from "react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import Card from "@/components/common/Card";
import { EXAMPLE_FLOW as DATA } from "@/constants/howItWorks";
import { HowItWorksIcon } from "./icons";

/**
 * Concrete 5-step example ("Will global inflation fall below 3% in 2027?") from Question to On-Chain Record.
 */
export default function ExampleFlowCard() {
  return (
    <Card className="p-4 sm:p-5">
      <h2 className="mb-3 text-base font-bold text-textPrimary sm:text-lg">{DATA.title}</h2>

      <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
        {DATA.steps.map((step, idx) => (
          <Fragment key={step.label}>
            <Card
              variant="neon"
              tone={step.tone}
              size="sm"
              className="relative flex flex-1 flex-col items-center justify-center text-center"
            >
              {step.hasBadge && (
                <span className="absolute -top-2.5 left-2.5 rounded-md bg-actionPrimary px-2 py-0.5 text-[10px] font-bold text-textOnAction">
                  {DATA.badge}
                </span>
              )}

              <span
                className="grid h-8 w-8 place-items-center rounded-lg"
                style={{ backgroundColor: `${step.color}20`, color: step.color }}
              >
                <HowItWorksIcon name={step.icon} className="h-4 w-4" />
              </span>

              <p className="mt-1.5 text-[11px] font-medium text-textSecondary">{step.label}</p>

              {step.value && (
                <p className="mt-1 text-xs font-bold leading-snug text-textPrimary">
                  {step.value}
                </p>
              )}

              {step.highlight && (
                <p
                  className={`mt-1 flex items-center justify-center gap-1.5 font-fontPrimary text-sm font-bold ${
                    step.highlightTone === "verify" ? "text-badgeVerify" : "text-textPrimary"
                  }`}
                >
                  {step.verifiedDot && (
                    <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-badgeVerify text-textOnAction">
                      <LuCheck aria-hidden="true" className="h-2.5 w-2.5" />
                    </span>
                  )}
                  {step.highlight}
                </p>
              )}

              {step.subtext && (
                <p className="mt-0.5 text-[11px] text-textSecondary">{step.subtext}</p>
              )}
            </Card>

            {idx < DATA.steps.length - 1 && (
              <LuArrowRight
                aria-hidden="true"
                className="mx-auto h-4 w-4 shrink-0 rotate-90 text-accentCyan lg:mx-0 lg:rotate-0"
              />
            )}
          </Fragment>
        ))}
      </div>
    </Card>
  );
}
