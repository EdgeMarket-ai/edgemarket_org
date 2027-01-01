import { OPEN_MARKETS } from "@/constants/predictionIntelligence";
import { tint } from "./icons";
import Panel from "./Panel";

const Odds = ({ value, className }) => (
  <span className={`inline-block w-11 rounded-md py-0.5 text-center font-semibold ${className}`} style={tint}>{value}%</span>
);

export default function OpenMarkets({ className }) {
  return (
    <Panel title="Open Prediction Markets" linkLabel="View all" className={className}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] text-[11px] text-textPrimary">
          <thead className="text-textSecondary">
            <tr>
              <th scope="col" className="w-6 pb-1 text-left font-normal">#</th>
              <th scope="col" className="pb-1 text-left font-normal">Market</th>
              <th scope="col" className="pb-1 text-center font-normal">YES</th>
              <th scope="col" className="pb-1 text-center font-normal">NO</th>
              <th scope="col" className="pb-1 text-right font-normal">Volume (USDT)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderPrimary">
            {OPEN_MARKETS.map((m, i) => (
              <tr key={m.market}>
                <td className="py-1.5">{i + 1}</td>
                <td className="py-1.5 pr-2">{m.market}</td>
                <td className="px-1 text-center"><Odds value={m.yes} className="text-badgeVerify" /></td>
                <td className="px-1 text-center"><Odds value={m.no} className="text-danger" /></td>
                <td className="text-right">{m.volume}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
