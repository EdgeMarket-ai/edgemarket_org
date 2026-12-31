import Card from "@/components/common/Card";
import { TRUST_TRANSPARENCY as DATA } from "@/constants/howItWorks";
import { HowItWorksIcon } from "./icons";

/**
 * 4-column Trust, Verification & Transparency strip.
 */
export default function TrustTransparencyCard() {
  return (
    <Card className="p-4 sm:p-5">
      <h2 className="mb-4 text-base font-bold text-textPrimary sm:text-lg">{DATA.title}</h2>

      <ul className="grid grid-cols-1 gap-4 divide-borderPrimary sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x">
        {DATA.items.map((item) => (
          <li key={item.title} className="flex items-start gap-3 lg:px-4 lg:first:pl-0 lg:last:pr-0">
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
              style={{ backgroundColor: `${item.color}20`, color: item.color }}
            >
              <HowItWorksIcon name={item.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-xs font-bold text-textPrimary">{item.title}</h3>
              <p className="mt-1 text-[11px] leading-snug text-textSecondary">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
