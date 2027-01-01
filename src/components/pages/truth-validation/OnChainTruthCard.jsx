import Card from "@/components/common/Card";
import { ON_CHAIN_TRUTH as DATA } from "@/constants/truthValidation";
import { TruthIcon } from "./icons";

/**
 * On-Chain Truth and Transparency banner with 4 auditable pillars.
 */
export default function OnChainTruthCard() {
  return (
    <Card variant="neon" tone="blue" size="md" className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
      <div className="flex items-start gap-4 lg:col-span-6">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-accentBlue/35 bg-accentBlue/15 text-accentCyan">
          <TruthIcon name="box" className="h-8 w-8" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-bold text-textPrimary sm:text-lg">{DATA.title}</h2>
          <p className="mt-1 text-xs leading-relaxed text-textSecondary">{DATA.description}</p>
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-3 divide-borderPrimary sm:grid-cols-4 lg:col-span-6 lg:divide-x">
        {DATA.pillars.map((pillar) => (
          <li
            key={pillar.label}
            className="flex flex-col items-center justify-center gap-2 rounded-lg border border-borderPrimary/70 bg-bgSurface/60 px-3 py-3 text-center lg:rounded-none lg:border-0 lg:bg-transparent lg:py-1"
          >
            <span
              className="grid h-8 w-8 place-items-center rounded-full"
              style={{ backgroundColor: `${pillar.color}24`, color: pillar.color }}
            >
              <TruthIcon name={pillar.icon} className="h-4 w-4" />
            </span>
            <span className="text-[11px] font-medium leading-tight text-textPrimary">
              {pillar.label}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
