import { FaBitcoinSign } from "react-icons/fa6";
import { GiBrain } from "react-icons/gi";
import { SiBitcoin, SiEthereum, SiSolana } from "react-icons/si";
import {
  LuChartColumnBig,
  LuCoins,
  LuCpu,
  LuDiamond,
  LuDroplet,
  LuEllipsis,
  LuGamepad2,
  LuGlobe,
  LuLandmark,
  LuLayers,
  LuNetwork,
  LuRocket,
  LuScale,
  LuShieldCheck,
  LuSmile,
} from "react-icons/lu";

/**
 * Avatar for a market or topic (shared across pages): icon + tone for the tinted style, and
 * `solid` classes (plus an optional `solidIcon`) for the filled, brand-like style used in tables.
 */
export const MARKET_ICON_MAP = {
  bitcoin: { icon: SiBitcoin, solidIcon: FaBitcoinSign, tone: "orange", solid: "bg-accentGold text-white" },
  ethereum: { icon: SiEthereum, tone: "indigo", solid: "bg-bgPrimary text-textPrimary ring-1 ring-borderInput" },
  solana: { icon: SiSolana, tone: "purple", solid: "bg-bgPrimary text-accentPurple ring-1 ring-borderInput" },
  macro: { icon: LuLandmark, tone: "blue", solid: "bg-accentBlue text-white" },
  ai: { icon: LuCpu, tone: "cyan", solid: "bg-bgPrimary text-textSecondary ring-1 ring-borderInput" },
  rocket: { icon: LuRocket, tone: "blue", solid: "bg-accentBlue text-white" },
  defi: { icon: LuDroplet, tone: "cyan", solid: "bg-accentCyan text-white" },
  gaming: { icon: LuGamepad2, tone: "purple", solid: "bg-accentPurple text-white" },
  global: { icon: LuGlobe, tone: "blue", solid: "bg-accentBlue text-white" },
  layers: { icon: LuLayers, tone: "purple", solid: "bg-accentPurple text-white" },
  regulation: { icon: LuScale, tone: "orange", solid: "bg-accentOrange text-white" },
  infrastructure: { icon: LuNetwork, tone: "blue", solid: "bg-accentBlue text-white" },
  memecoins: { icon: LuSmile, tone: "orange", solid: "bg-accentOrange text-white" },
  crypto: { icon: LuCoins, tone: "blue", solid: "bg-accentBlue text-white" },
  polymarket: { icon: LuChartColumnBig, tone: "blue", solid: "bg-accentBlue text-white" },
  edgemarket: { icon: GiBrain, tone: "orange", solid: "bg-accentOrange/20 text-accentOrange ring-1 ring-accentOrange/60" },
  gnosis: { icon: LuShieldCheck, tone: "verify", solid: "bg-bgPrimary text-textPrimary ring-1 ring-borderInput" },
  augur: { icon: LuDiamond, tone: "indigo", solid: "bg-bgPrimary text-textSecondary ring-1 ring-borderInput" },
  "other-platforms": { icon: LuEllipsis, tone: "muted", solid: "bg-bgSurface text-textSecondary ring-1 ring-borderInput" },
};
