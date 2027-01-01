import { LuCheck } from "react-icons/lu";
import Card from "@/components/common/Card";
import { ECOSYSTEM } from "@/constants/predictionIntelligence";
import { Icon, tint } from "./icons";

export default function EcosystemCards() {
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold text-textPrimary">{ECOSYSTEM.title}</h2>
      <div className="grid gap-3 lg:grid-cols-3">
        {ECOSYSTEM.cards.map((c) => (
          <div key={c.name} className="flex [&>*]:flex-1">
            <Card variant="neon" tone={c.tone} className="p-4">
              <div className="flex items-center gap-3 border-b border-borderPrimary pb-2">
                <Icon name={c.icon} className={`h-9 w-9 shrink-0 ${c.text}`} />
                <div>
                  <h3 className="text-sm font-bold text-textPrimary">{c.name}</h3>
                  <p className="text-[11px] text-textSecondary">{c.note}</p>
                </div>
              </div>
              <ul className="mt-3 space-y-2">
                {c.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-textPrimary">
                    <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${c.text}`} style={tint}>
                      <LuCheck aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
