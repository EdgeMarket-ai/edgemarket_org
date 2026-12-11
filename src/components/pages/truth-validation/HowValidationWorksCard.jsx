import { LuArrowRight } from "react-icons/lu";
import DashboardPanel from "@/components/common/DashboardPanel";
import Illustration from "@/components/common/Illustration";
import { HOW_VALIDATION_WORKS, VALIDATION_STEP_ILLUSTRATIONS } from "@/constants/truthValidation";

/**
 * Four-step explainer of the community validation pipeline: centred steps with large glowing
 * orb illustrations and an arrow between steps (arrows only when the steps sit in a single row).
 */
export default function HowValidationWorksCard({ className = "" }) {
  const { steps } = HOW_VALIDATION_WORKS;

  return (
    <DashboardPanel
      id="how-it-works"
      titleId="how-it-works-title"
      title={HOW_VALIDATION_WORKS.title}
      className={className}
      bodyClassName="flex items-center"
    >
      <ol className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:flex lg:gap-0">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.id}
              className="relative flex flex-col items-center text-center lg:flex-1 lg:px-3"
            >
              <Illustration
                name={VALIDATION_STEP_ILLUSTRATIONS[step.id]}
                tone={step.tone}
                size={88}
                className="-m-3 h-22 w-22"
              />
              {!isLast && (
                <LuArrowRight
                  className="absolute top-6 -right-2 hidden h-4 w-4 text-accentBlue/70 lg:block"
                  aria-hidden="true"
                />
              )}
              <h3 className="mt-5 text-13 font-semibold text-textPrimary">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-2 text-11 leading-relaxed text-textSecondary">{step.description}</p>
            </li>
          );
        })}
      </ol>
    </DashboardPanel>
  );
}
