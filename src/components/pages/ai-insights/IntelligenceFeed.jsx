import { INTELLIGENCE_FEED } from "@/constants/aiInsights";
import AiPanel from "./AiPanel";
import { Icon } from "./icons";

const CATEGORY_STYLES = {
  Markets: "border-accentBlue/35 bg-accentBlue/15 text-accentBlue",
  "AI & Data": "border-badgeVerify/35 bg-badgeVerify/15 text-badgeVerify",
  "On-Chain": "border-accentCyan/35 bg-accentCyan/15 text-accentCyan",
  DeFi: "border-accentPurple/35 bg-accentPurple/15 text-accentPurple",
  Macro: "border-accentGold/35 bg-accentGold/15 text-accentGold",
};

export default function IntelligenceFeed() {
  return (
    <AiPanel title="AI Intelligence Feed" linkLabel="View all insights">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] text-xs text-textPrimary">
          <thead className="text-[11px] text-textSecondary">
            <tr className="border-y border-borderPrimary">
              <th scope="col" className="py-1.5 pl-3 text-left font-normal">Time</th>
              <th scope="col" colSpan={2} className="text-left font-normal">Insight</th>
              <th scope="col" className="w-32 text-center font-normal">Category</th>
              <th scope="col" className="w-28 text-center font-normal">Confidence</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderPrimary">
            {INTELLIGENCE_FEED.map((item) => (
              <tr key={item.text}>
                <td className="w-28 whitespace-nowrap py-1.5 pl-3 text-[11px] text-textSecondary">{item.time}</td>
                <td className="w-10" style={{ color: item.color }}><Icon name={item.icon} className="h-5 w-5" /></td>
                <td className="pr-3">{item.text}</td>
                <td className="text-center">
                  <span className={`inline-block w-24 rounded-md border py-0.5 text-[11px] font-semibold ${CATEGORY_STYLES[item.category] ?? "border-borderPrimary text-textSecondary"}`}>
                    {item.category}
                  </span>
                </td>
                <td className="text-center">
                  <span className="inline-block w-14 rounded-md border border-badgeVerify/35 bg-badgeVerify/15 py-0.5 text-[11px] font-semibold text-badgeVerify">{item.confidence}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AiPanel>
  );
}
