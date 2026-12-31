import Card from "@/components/common/Card";
import { RESULT_BANNER as DATA } from "@/constants/howItWorks";
import { HowItWorksIcon } from "./icons";

/**
 * Closing "The Result" neon banner with 3 outcome pillars.
 */
export default function ResultBannerCard() {
  return (
    <Card variant="neon" tone="blue" size="md" className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
      <div className="flex items-start gap-4 lg:col-span-6">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accentCyan/15 text-accentCyan">
          <HowItWorksIcon name="target" className="h-7 w-7" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-bold text-textPrimary sm:text-lg">{DATA.title}</h2>
          <p className="mt-1 text-xs leading-relaxed text-textSecondary">{DATA.description}</p>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-3 divide-borderPrimary sm:grid-cols-3 lg:col-span-6 lg:divide-x">
        {DATA.items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-borderPrimary/70 bg-bgSurface/60 px-3 py-3 text-center sm:rounded-none sm:border-0 sm:bg-transparent sm:py-1"
          >
            <span style={{ color: item.color }}>
              <HowItWorksIcon name={item.icon} className="h-6 w-6" />
            </span>
            <h3 className="text-xs font-bold text-textPrimary">{item.title}</h3>
            <p className="text-[11px] text-textSecondary">{item.subtitle}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
