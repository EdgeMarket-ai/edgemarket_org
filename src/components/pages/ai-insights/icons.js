import { FaBitcoin, FaEthereum, FaXTwitter } from "react-icons/fa6";
import { SiBnbchain, SiSolana } from "react-icons/si";
import {
  LuBrain, LuChartColumn, LuCpu, LuFileText, LuGlobe, LuLayers, LuLink, LuTarget,
  LuTrendingUp, LuTriangleAlert, LuUsers,
} from "react-icons/lu";

const ICONS = {
  brain: LuBrain, target: LuTarget, bars: LuChartColumn, layers: LuLayers, users: LuUsers, link: LuLink,
  file: LuFileText, trend: LuTrendingUp, cpu: LuCpu, alert: LuTriangleAlert, globe: LuGlobe,
  bitcoin: FaBitcoin, eth: FaEthereum, bnb: SiBnbchain, sol: SiSolana, x: FaXTwitter,
};

export function Icon({ name, ...props }) {
  const Component = ICONS[name];
  return Component ? <Component aria-hidden="true" {...props} /> : null;
}
