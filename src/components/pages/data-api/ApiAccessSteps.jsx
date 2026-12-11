import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import Illustration from "@/components/common/Illustration";
import { DATA_API_ACCESS } from "@/constants/dataApi";
import SectionTitle from "./SectionTitle";

/**
 * "Get API access": the three steps in one neon panel, with arrows between them on wider screens.
 */
export default function ApiAccessSteps() {
  const { steps } = DATA_API_ACCESS;

  return (
    <section id="api-access" aria-labelledby="api-access-title" className="scroll-mt-20">
      <SectionTitle id="api-access-title" title={DATA_API_ACCESS.title} />

      <Card variant="neon" tone="blue" size="lg" hover={false} className="mt-5 sm:px-7 sm:py-6">
        <ol className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <li key={step.id} className="relative md:pr-10">
              <Illustration name={step.illustration} size={52} className="-m-1.5 h-13 w-13" />
              <h3 className="mt-3 font-fontPrimary text-lg font-bold text-textPrimary sm:text-xl">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-textSecondary">{step.description}</p>
              {index < steps.length - 1 && (
                <LuArrowRight
                  aria-hidden="true"
                  className="absolute top-16 right-2 hidden h-5 w-5 text-accentBlue md:block"
                />
              )}
            </li>
          ))}
        </ol>
      </Card>
    </section>
  );
}
