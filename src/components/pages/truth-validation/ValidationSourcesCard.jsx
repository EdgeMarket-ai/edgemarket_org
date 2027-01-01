import Card from "@/components/common/Card";
import { VALIDATION_SOURCES as DATA } from "@/constants/truthValidation";

/**
 * Donut chart showing Validation Sources breakdown (Web2, Web3, GatePredict).
 */
export default function ValidationSourcesCard({ className = "" }) {
  const total = DATA.items.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className={`flex min-w-0 flex-col p-4 ${className}`}>
      <h2 className="mb-3 text-base font-bold text-textPrimary">{DATA.title}</h2>

      <div className="flex flex-1 flex-wrap items-center justify-center gap-5">
        <div className="relative h-40 w-40 shrink-0">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full -rotate-90">
            {DATA.items.map((item, i) => {
              const offset = DATA.items.slice(0, i).reduce((sum, x) => sum + x.value, 0);
              const size = (item.value / total) * 100;
              return (
                <circle
                  key={item.label}
                  cx="50"
                  cy="50"
                  r="41"
                  fill="none"
                  strokeWidth="12"
                  pathLength="100"
                  stroke={item.color}
                  strokeDasharray={`${size} ${100 - size}`}
                  strokeDashoffset={(-offset / total) * 100}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="font-fontPrimary text-2xl font-bold leading-none text-textPrimary">
              {DATA.total}
            </p>
            <p className="mt-1 text-[11px] leading-tight text-textSecondary">
              Validated<br />Outcomes
            </p>
          </div>
        </div>

        <ul className="min-w-44 flex-1 space-y-3 text-xs text-textPrimary">
          {DATA.items.map((item) => (
            <li key={item.label} className="flex items-center gap-2.5">
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="truncate text-textSecondary">{item.label}</span>
              <span className="ml-auto font-bold tabular-nums text-textPrimary">{item.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
