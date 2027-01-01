import Link from "next/link";
import { LuArrowRight, LuInfo, LuRadio } from "react-icons/lu";
import Card from "@/components/common/Card";
import Sparkline from "@/components/pages/global-sentiment/Sparkline";
import { SECTOR_INSIGHTS_DATA as DATA } from "@/constants/aiInsights";
import { Icon } from "./icons";

function ImpactBadge({ status }) {
  const isBullish = status === "Bullish";
  return (
    <span
      className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
        isBullish
          ? "border-badgeVerify/40 bg-badgeVerify/15 text-badgeVerify"
          : "border-borderPrimary bg-bgSurface text-textSecondary"
      }`}
    >
      {status}
    </span>
  );
}

/**
 * Sector Insights tab view for /ai-insights matching the client reference layout.
 */
export default function SectorInsightsSection() {
  const maxPct = Math.max(...DATA.sectors.map((s) => s.pct));

  return (
    <div className="space-y-4">
      {/* Row 1: Sector Performance (24h) + Sector Rankings */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            Sector Performance (24h)
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <ul className="flex flex-1 flex-col justify-between gap-2.5 text-xs">
            {DATA.sectors.map((s) => (
              <li key={s.name} className="flex items-center gap-2.5">
                <span style={{ color: s.color }}>
                  <Icon name={s.icon} className="h-4 w-4 shrink-0" />
                </span>
                <span className="w-24 shrink-0 truncate font-medium text-textPrimary">{s.name}</span>
                <span className="h-3 flex-1 overflow-hidden rounded-sm bg-bgSurface">
                  <span
                    className="block h-full rounded-sm bg-gradient-to-r from-badgeVerify to-accentCyan"
                    style={{ width: `${(s.pct / maxPct) * 100}%` }}
                  />
                </span>
                <span className="w-14 shrink-0 text-right font-bold tabular-nums text-badgeVerify">
                  {s.change}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-7">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            Sector Rankings
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] text-xs text-textPrimary">
              <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
                <tr>
                  <th scope="col" className="pb-2 pr-2 text-left font-normal">#</th>
                  <th scope="col" className="pb-2 pr-3 text-left font-normal">Sector</th>
                  <th scope="col" className="pb-2 pr-3 text-right font-normal">Market Cap</th>
                  <th scope="col" className="pb-2 pr-3 text-right font-normal">Volume (24h)</th>
                  <th scope="col" className="pb-2 text-right font-normal">Change (24h)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderPrimary">
                {DATA.sectors.map((s) => (
                  <tr key={s.name}>
                    <td className="py-1.5 pr-2 text-textSecondary">{s.rank}</td>
                    <td className="py-1.5 pr-3">
                      <span className="inline-flex items-center gap-2 font-medium text-textPrimary">
                        <span style={{ color: s.color }}>
                          <Icon name={s.icon} className="h-4 w-4" />
                        </span>
                        {s.name}
                      </span>
                    </td>
                    <td className="py-1.5 pr-3 text-right tabular-nums text-textPrimary">{s.marketCap}</td>
                    <td className="py-1.5 pr-3 text-right tabular-nums text-textPrimary">{s.volume}</td>
                    <td className="py-1.5 text-right font-bold tabular-nums text-badgeVerify">{s.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Row 2: Sector Market Share + Top Sector Movers (24h) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col p-4 lg:col-span-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
            Sector Market Share
            <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
          </h2>

          <div className="flex flex-1 flex-col gap-2">
            <div className="flex flex-1 gap-2">
              {DATA.marketShareTop.map((block) => (
                <div
                  key={block.name}
                  className={`flex min-w-0 flex-col justify-between rounded-xl p-3 text-white ${block.bg}`}
                  style={{ flexGrow: block.flex }}
                >
                  <p className="truncate text-xs font-semibold text-white/90">{block.name}</p>
                  <p className="mt-2 font-fontPrimary text-lg font-bold leading-none sm:text-2xl">
                    {block.share}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {DATA.marketShareBottom.map((block) => (
                <div
                  key={block.name}
                  className={`flex min-w-0 flex-col justify-between rounded-xl p-2.5 text-white ${block.bg}`}
                >
                  <p className="truncate text-[11px] font-semibold text-white/90">{block.name}</p>
                  <p className="mt-1 font-fontPrimary text-sm font-bold leading-none">{block.share}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="flex min-w-0 flex-col p-4 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
              Top Sector Movers (24h)
              <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
            </h2>
            <Link href="/trending-markets" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
              View all <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-xs text-textPrimary">
              <thead className="border-b border-borderPrimary text-[11px] text-textSecondary">
                <tr>
                  <th scope="col" className="pb-2 pr-2 text-left font-normal">#</th>
                  <th scope="col" className="pb-2 pr-3 text-left font-normal">Sector</th>
                  <th scope="col" className="pb-2 pr-3 text-right font-normal">Change (24h)</th>
                  <th scope="col" className="pb-2 pr-3 text-right font-normal">Volume (24h)</th>
                  <th scope="col" className="pb-2 text-left font-normal">Key Driver</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderPrimary">
                {DATA.sectors.slice(0, 5).map((s) => (
                  <tr key={s.name}>
                    <td className="py-2 pr-2 text-textSecondary">{s.rank}</td>
                    <td className="py-2 pr-3">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-textPrimary">
                        <span style={{ color: s.color }}>
                          <Icon name={s.icon} className="h-4 w-4" />
                        </span>
                        {s.name}
                      </span>
                    </td>
                    <td className="py-2 pr-3 text-right font-bold tabular-nums text-badgeVerify">{s.change}</td>
                    <td className="py-2 pr-3 text-right tabular-nums text-textPrimary">{s.volume}</td>
                    <td className="py-2 text-textSecondary">{s.driver}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Row 3: AI Sector Insights */}
      <Card className="p-4">
        <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-textPrimary">
          AI Sector Insights
          <LuInfo aria-hidden="true" className="h-3.5 w-3.5 text-textSecondary" />
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {DATA.aiInsights.map((card, i) => (
            <Card
              key={card.name}
              variant="neon"
              tone={card.tone}
              hover={false}
              className="flex flex-col justify-between overflow-hidden p-0"
            >
              <div className="p-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-xs font-bold text-textPrimary">
                    <span style={{ color: card.color }}>
                      <Icon name={card.icon} className="h-4 w-4" />
                    </span>
                    {card.name}
                  </h3>
                  <ImpactBadge status={card.status} />
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-textSecondary">{card.text}</p>
              </div>
              <Sparkline color={card.color} id={`sector-ai-${i}`} className="h-8" />
            </Card>
          ))}
        </div>
      </Card>

      {/* Row 4: Live Sector Intelligence Feed */}
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-accentBlue/15 text-accentCyan">
              <LuRadio aria-hidden="true" className="h-4 w-4" />
            </span>
            Live Sector Intelligence Feed
          </h2>
          <Link href="/trending-markets" className="flex items-center gap-1 text-xs font-medium text-accentCyan hover:underline">
            View all insights <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[38rem] text-xs text-textPrimary">
            <thead className="border-y border-borderPrimary text-[11px] text-textSecondary">
              <tr>
                <th scope="col" className="py-2 pl-2 text-left font-normal">Time</th>
                <th scope="col" className="py-2 text-left font-normal">Sector</th>
                <th scope="col" className="py-2 pl-3 text-left font-normal">Insight</th>
                <th scope="col" className="py-2 pr-2 text-center font-normal">Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderPrimary">
              {DATA.feed.map((row) => (
                <tr key={row.insight}>
                  <td className="w-24 whitespace-nowrap py-2.5 pl-2 text-[11px] text-textSecondary">{row.time}</td>
                  <td className="w-28 py-2.5">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-textPrimary">
                      <span style={{ color: row.color }}>
                        <Icon name={row.icon} className="h-4 w-4" />
                      </span>
                      {row.sector}
                    </span>
                  </td>
                  <td className="py-2.5 pl-3 pr-3 font-medium text-textPrimary">{row.insight}</td>
                  <td className="w-24 py-2.5 pr-2 text-center">
                    <ImpactBadge status={row.impact} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
