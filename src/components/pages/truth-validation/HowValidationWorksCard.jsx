import { LuArrowRight } from "react-icons/lu";
import DashboardPanel from "@/components/common/DashboardPanel";
import { HOW_VALIDATION_WORKS, VALIDATION_STEP_ICON_MAP } from "@/constants/truthValidation";
import { TONES } from "@/constants/tones";

/**
 * Four-step explainer of the community validation pipeline.
 */
export default function HowValidationWorksCard({ className = "" }) {
  const { steps } = HOW_VALIDATION_WORKS;

  return (
    <DashboardPanel
      id="how-it-works"
      titleId="how-it-works-title"
      title={HOW_VALIDATION_WORKS.title}
      className={className}
    >
      <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = VALIDATION_STEP_ICON_MAP[step.id];
          const tone = TONES[step.tone] || TONES.blue;
          const isLast = index === steps.length - 1;

          return (
            <li key={step.id} className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full ring-1 shadow-lg ${tone.ring}`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              {!isLast && (
                <LuArrowRight
                  className="absolute top-5 -right-5 hidden h-4 w-4 text-textPlaceholder lg:block"
                  aria-hidden="true"
                />
              )}
              <h3 className="mt-4 text-13 font-semibold text-textPrimary">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-textSecondary">{step.description}</p>
            </li>
          );
        })}
      </ol>
    </DashboardPanel>
  );
}
