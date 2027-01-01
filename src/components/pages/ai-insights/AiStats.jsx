import { LuArrowUp } from "react-icons/lu";
import { AI_STATS } from "@/constants/aiInsights";
import { Icon } from "./icons";

export default function AiStats({ items = AI_STATS }) {
  return (
    <ul className="relative grid grid-cols-2 gap-3 md:grid-cols-5">
      {items.map((s) => (
        <li
          key={s.label}
          className="flex items-center gap-2 rounded-xl border p-3 last:col-span-2 md:p-2 md:last:col-span-1 xl:gap-4 xl:p-3"
          style={{
            borderColor: s.color,
            background: `linear-gradient(135deg, ${s.color}24, var(--bg-secondary) 80%)`,
            boxShadow: `0 0 14px ${s.color}33`,
          }}
        >
          <span style={{ color: s.color }}>
            <Icon name={s.icon} className="h-9 w-9 shrink-0 md:h-7 md:w-7 xl:h-10 xl:w-10" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] text-textSecondary">{s.label}</p>
            <p className="text-xl font-bold leading-tight text-textPrimary xl:text-2xl">{s.value}</p>
            {s.change ? (
              <p className="flex items-center gap-0.5 whitespace-nowrap text-xs font-semibold text-badgeVerify">
                <LuArrowUp aria-hidden="true" />
                {s.change}
              </p>
            ) : (
              <p className="whitespace-nowrap text-xs text-textSecondary">{s.note}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
