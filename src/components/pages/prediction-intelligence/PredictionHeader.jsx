import { PREDICTION_HEADER as HEADER } from "@/constants/predictionIntelligence";
import { Icon, tint } from "./icons";

const NODES = [
  [40, 92], [58, 58], [88, 36], [126, 26], [166, 34], [196, 56], [210, 88], [194, 116], [162, 126], [150, 158],
  [134, 130], [102, 124], [66, 118], [80, 82], [110, 58], [146, 64], [176, 88], [138, 98], [108, 94],
];
const CANDLES = [[252, 110], [268, 120], [284, 96], [300, 104], [316, 80], [332, 90], [348, 62], [364, 70], [380, 42], [396, 30]];

function HeroArt() {
  // Connect every pair of nodes that sit close together
  const edges = NODES.flatMap((a, i) =>
    NODES.slice(i + 1).filter((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 52).map((b) => `M${a}L${b}`)
  ).join("");

  return (
    <svg viewBox="0 0 410 175" aria-hidden="true" className="pointer-events-none absolute -top-4 right-0 hidden h-40 w-[42%] md:block">
      {CANDLES.map(([x, y], i) => (
        <g key={x} className={i % 3 === 1 ? "text-accentPurple" : "text-badgeVerify"} stroke="currentColor" opacity="0.7">
          <path d={`M${x} ${y - 12}v54`} />
          <path d={`M${x} ${y}v28`} strokeWidth="8" />
        </g>
      ))}
      <g className="text-accentBlue" stroke="currentColor" fill="currentColor">
        <path d={edges} fill="none" strokeOpacity="0.6" />
        <path d="M40 92C30 50 90 14 138 22S226 56 214 96C204 128 170 124 160 134L152 168C140 140 122 132 100 130S48 122 40 92Z" fill="none" strokeWidth="2.5" />
        {NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" />)}
      </g>
    </svg>
  );
}

export default function PredictionHeader() {
  return (
    <header className="relative">
      <HeroArt />
      <div className="relative md:max-w-[58%]">
        <p className="flex items-center gap-2 text-sm font-bold uppercase text-accentCyan">
          <span aria-hidden="true" className="h-0.5 w-4 bg-current" />
          {HEADER.eyebrow}
        </p>
        <h1 className="font-fontPrimary text-3xl font-bold text-textPrimary sm:text-4xl">{HEADER.title}</h1>
        <p className="mt-1 max-w-xl text-sm text-textSecondary">{HEADER.subtitle}</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {HEADER.features.map((f) => (
            <li key={f.label} className="flex items-center gap-2 text-xs text-textPrimary">
              <span className={`grid h-7 w-7 place-items-center rounded-full ${f.text}`} style={tint}>
                <Icon name={f.icon} className="h-4 w-4" />
              </span>
              {f.label}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
