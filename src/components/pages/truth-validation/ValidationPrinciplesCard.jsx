import ArrowLink from "@/components/common/ArrowLink";
import DashboardPanel from "@/components/common/DashboardPanel";
import {
  VALIDATION_PRINCIPLE_ICON_MAP,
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
          const Icon = VALIDATION_PRINCIPLE_ICON_MAP[item.id];
          return (
            <li key={item.id} className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accentBlue/10 text-accentBlue ring-1 ring-accentBlue/30">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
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
