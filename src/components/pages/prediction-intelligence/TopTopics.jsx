import { LuArrowUp } from "react-icons/lu";
import { TOP_TOPICS } from "@/constants/predictionIntelligence";
import { Icon } from "./icons";
import Panel from "./Panel";

export default function TopTopics({ className }) {
  return (
    <Panel title="Top Prediction Topics" linkLabel="View all" className={className}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[24rem] text-[11px] text-textPrimary">
          <thead className="text-textSecondary">
            <tr>
              <th scope="col" className="w-6 pb-1 text-left font-normal">#</th>
              <th scope="col" className="pb-1 text-left font-normal">Topic</th>
              <th scope="col" className="pb-1 text-center font-normal">Markets</th>
              <th scope="col" className="pb-1 text-center font-normal">Conviction</th>
              <th scope="col" className="pb-1 text-right font-normal">Trend (24h)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderPrimary">
            {TOP_TOPICS.map((t, i) => (
              <tr key={t.topic}>
                <td className="py-1.5">{i + 1}</td>
                <td className="py-1.5">
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <Icon name={t.icon} className={`h-4 w-4 ${t.text}`} />{t.topic}
                  </span>
                </td>
                <td className="text-center">{t.markets}</td>
                <td className="text-center font-bold text-badgeVerify">{t.conviction}</td>
                <td className="text-right font-semibold text-badgeVerify">
                  <span className="inline-flex items-center gap-0.5"><LuArrowUp aria-hidden="true" />{t.trend}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
