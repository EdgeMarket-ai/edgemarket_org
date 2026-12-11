import ArrowLink from "@/components/common/ArrowLink";
import DashboardPanel from "@/components/common/DashboardPanel";
import Illustration from "@/components/common/Illustration";
import {
  VALIDATION_PRINCIPLE_ILLUSTRATIONS,
  VALIDATION_PRINCIPLES,
} from "@/constants/truthValidation";

/**
 * The principles behind truth validation, with a link to the methodology docs.
 */
export default function ValidationPrinciplesCard({ className = "" }) {
  return (
    <DashboardPanel
      id="validation-principles"
      titleId="validation-principles-title"
      title={VALIDATION_PRINCIPLES.title}
      className={className}
    >
      <ul className="space-y-3.5">
        {VALIDATION_PRINCIPLES.items.map((item) => {
          return (
            <li key={item.id} className="flex items-start gap-3">
              <Illustration
                name={VALIDATION_PRINCIPLE_ILLUSTRATIONS[item.id]}
                size={48}
                className="-m-1.5 h-12 w-12"
              />
              <div>
                <h3 className="text-13 font-semibold text-textPrimary">{item.title}</h3>
                <p className="mt-0.5 text-xs leading-snug text-textSecondary">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <ArrowLink href={VALIDATION_PRINCIPLES.linkHref} className="mt-5 text-xs">
        {VALIDATION_PRINCIPLES.linkLabel}
      </ArrowLink>
    </DashboardPanel>
  );
}
