import Sparkline from "@/components/charts/Sparkline";
import Card from "@/components/common/Card";
import DeltaValue from "@/components/common/DeltaValue";
import { TONES } from "@/constants/tones";

/** Desktop column count per number of tiles (full literals so Tailwind can detect them). */
const XL_COLUMNS = {
  4: "xl:grid-cols-4",
  5: "xl:grid-cols-5",
  6: "xl:grid-cols-6",
};

/**
 * Row of KPI tiles. Icon + label share the top row; the figures get the full card width below
 * (centred on mobile, tucked under the label once tiles are wide enough).
 * Items with a `sparkline` get a trend line along the bottom of the tile.
 * iconVariant: "tile" (rounded square, outline icon) or "orb" (round, colour-filled, glowing —
 * pairs with solid icons and gives the trend line a glow too).
 *
 * items:   [{ id, label, value, delta, trend: "up" | "down", tone, deltaTone?, sparkline? }]
 * iconMap: { [item.id]: IconComponent }
 */
export default function StatTiles({ items = [], iconMap = {}, caption, iconVariant = "tile" }) {
  const orb = iconVariant === "orb";
  // On the 2-column mobile grid, let an odd last tile span the full row.
  const lastSpan = items.length % 2 === 1 ? "last:col-span-2 md:last:col-span-1" : "";

  return (
    <ul className={`grid grid-cols-2 gap-3 md:grid-cols-3 ${XL_COLUMNS[items.length] || XL_COLUMNS[5]}`}>
      {items.map((stat) => {
        const Icon = iconMap[stat.id];
        const tone = TONES[stat.tone] || TONES.blue;

        return (
          <li key={stat.id} className={`min-w-0 ${lastSpan}`}>
            <Card className="flex h-full flex-wrap items-center gap-x-3 gap-y-3 md:items-start md:gap-y-1">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center ${
                  orb
                    ? `edge-orb-glow rounded-full ${tone.orb}`
                    : `rounded-xl border bg-linear-to-b ${tone.tile}`
                }`}
              >
                {Icon && <Icon className={orb ? "h-4.5 w-4.5" : "h-5 w-5"} aria-hidden="true" />}
              </span>
              <p className="min-w-0 flex-1 text-11 leading-tight text-textSecondary sm:text-sm">
                {stat.label}
              </p>
              <div className="basis-full text-center md:pl-13 md:text-left xl:pl-0 2xl:pl-13">
                <p className="font-fontPrimary text-xl font-semibold tabular-nums text-textPrimary sm:text-2xl">
                  {stat.value}
                </p>
                <DeltaValue
                  value={stat.delta}
                  trend={stat.trend}
                  tone={stat.deltaTone}
                  className="mt-1 text-xs"
                />
                {caption && (
                  <p className="mt-0.5 text-11 whitespace-nowrap text-textPlaceholder">{caption}</p>
                )}
              </div>
              {stat.sparkline && (
                <Sparkline
                  data={stat.sparkline}
                  tone={stat.sparklineTone || stat.tone}
                  glow={orb}
                  showPeakDots
                  className="mt-1 h-8 basis-full"
                />
              )}
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
