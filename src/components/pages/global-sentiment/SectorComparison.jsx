import { SECTOR_SENTIMENT } from "@/constants/globalSentiment";
import { Change, Icon } from "./icons";
import Panel from "./Panel";

const BADGES = {
  positive: "bg-badgeVerify/15 text-badgeVerify",
  neutral: "bg-bgSurface text-textSecondary",
  negative: "bg-danger/15 text-danger",
};

export default function SectorComparison({ className }) {
  return (
    <Panel title="Sector Sentiment Comparison" linkLabel="View all" className={className}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[22rem] text-[11px] text-textPrimary">
          <thead className="text-left text-textSecondary">
            <tr>
              {["#", "Sector", "Positive", "Neutral", "Negative", "Trend (24h)"].map((h) => (
                <th key={h} scope="col" className="pb-1 pr-2 font-normal last:pr-0 last:text-right">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SECTOR_SENTIMENT.map((row, i) => (
              <tr key={row.sector}>
                <td className="py-1 pr-2">{i + 1}</td>
                <td className="py-1 pr-2">
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <Icon name={row.icon} className={`h-4 w-4 ${row.icon === "bitcoin" ? "text-[#f7b01a]" : ""}`} />
                    {row.sector}
                  </span>
                </td>
                {Object.keys(BADGES).map((key) => (
                  <td key={key} className="py-1 pr-2">
                    <span className={`inline-block w-11 rounded-md py-0.5 text-center font-semibold ${BADGES[key]}`}>{row[key]}%</span>
                  </td>
                ))}
                <td className="whitespace-nowrap py-1 text-right">
                  <Change up={row.trend > 0}>{row.trend > 0 ? "+" : ""}{row.trend}%</Change>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
