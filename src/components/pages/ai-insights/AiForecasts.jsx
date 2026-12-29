import { LuArrowUp } from "react-icons/lu";
import { AI_FORECASTS } from "@/constants/aiInsights";
import AiPanel from "./AiPanel";
import { Icon } from "./icons";

export default function AiForecasts({ className }) {
  return (
    <AiPanel title="AI Forecasts (Top 5)" linkLabel="View all" className={className}>
      <table className="w-full flex-1 text-xs text-textPrimary">
        <thead className="text-[11px] text-textSecondary">
          <tr>
            <th scope="col" className="text-left font-normal"><span className="sr-only">Asset</span></th>
            <th scope="col" className="pb-1 text-right font-normal">Forecast (7D)</th>
            <th scope="col" className="pb-1 text-right font-normal">Confidence</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-borderPrimary">
          {AI_FORECASTS.map((f) => (
            <tr key={f.symbol}>
              <th scope="row" className="py-1.5 text-left font-medium">
                <span className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full text-white" style={{ background: f.color }}>
                    <Icon name={f.icon} className="h-3.5 w-3.5" />
                  </span>
                  {f.symbol}
                </span>
              </th>
              <td className="text-right font-bold text-badgeVerify">
                <span className="inline-flex items-center gap-1"><LuArrowUp aria-hidden="true" />{f.forecast}</span>
              </td>
              <td className="text-right">{f.confidence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AiPanel>
  );
}
