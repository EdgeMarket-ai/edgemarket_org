import { Fragment } from "react";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import { STEP_BY_STEP as DATA } from "@/constants/howItWorks";
import { HowItWorksIcon } from "./icons";

/**
 * 5-step horizontal process flow: Create -> Participate -> Analyse -> Validate -> Verify & Deliver.
 */
export default function StepByStepCard() {
  return (
    <Card className="p-4 sm:p-5">
      <h2 className="mb-3 text-base font-bold text-textPrimary sm:text-lg">{DATA.title}</h2>

      <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
        {DATA.steps.map((step, idx) => (
          <Fragment key={step.title}>
            <Card
              variant="neon"
              tone={step.tone}
              size="sm"
              className="flex flex-1 flex-col items-center justify-center text-center"
            >
              <span
                className="grid h-9 w-9 place-items-center rounded-lg"
                style={{ backgroundColor: `${step.color}20`, color: step.color }}
              >
                <HowItWorksIcon name={step.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-2 text-xs font-bold text-textPrimary">{step.title}</h3>
              <p className="mt-1 text-[11px] leading-snug text-textSecondary">{step.description}</p>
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
