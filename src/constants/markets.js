import { SiBitcoin, SiEthereum, SiSolana } from "react-icons/si";
import {
  LuCpu,
  LuDroplet,
  LuGamepad2,
  LuGlobe,
  LuLandmark,
  LuRocket,
} from "react-icons/lu";

/** Avatar for a market or topic (shared across pages): icon + tone. */
export const MARKET_ICON_MAP = {
  bitcoin: { icon: SiBitcoin, tone: "orange" },
  ethereum: { icon: SiEthereum, tone: "indigo" },
  solana: { icon: SiSolana, tone: "purple" },
  macro: { icon: LuLandmark, tone: "blue" },
  ai: { icon: LuCpu, tone: "cyan" },
  rocket: { icon: LuRocket, tone: "blue" },
  defi: { icon: LuDroplet, tone: "cyan" },
  gaming: { icon: LuGamepad2, tone: "purple" },
  global: { icon: LuGlobe, tone: "blue" },
};

