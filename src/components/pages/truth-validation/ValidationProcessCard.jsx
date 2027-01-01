import { Fragment } from "react";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import { VALIDATION_PROCESS as DATA } from "@/constants/truthValidation";
import { TruthIcon } from "./icons";

/**
 * 5-step Validation Process flow connected with arrows.
 */
export default function ValidationProcessCard() {
  return (
    <Card className="p-4">
      <h2 className="mb-3 text-base font-bold text-textPrimary">{DATA.title}</h2>

      <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
        {DATA.steps.map((item, idx) => (
          <Fragment key={item.step}>
            <Card
              variant="neon"
              tone={item.tone}
              size="sm"
              className="flex flex-1 flex-col items-center justify-center text-center"
            >
              <span
                className="grid h-9 w-9 place-items-center rounded-lg"
                style={{ backgroundColor: `${item.color}20`, color: item.color }}
              >
                <TruthIcon name={item.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-2 text-xs font-bold text-textPrimary">{item.step}</h3>
              <p className="mt-1 text-[11px] leading-snug text-textSecondary">{item.description}</p>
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
