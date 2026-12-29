import { FaBitcoin, FaEthereum } from "react-icons/fa6";
import { LuBox, LuChartColumn, LuCpu, LuDroplet, LuLaptop, LuLayers, LuLink, LuUsers, LuZap } from "react-icons/lu";

const ICONS = {
  zap: LuZap, layers: LuLayers, droplet: LuDroplet, link: LuLink, bars: LuChartColumn, users: LuUsers,
  bitcoin: FaBitcoin, eth: FaEthereum, cpu: LuCpu, laptop: LuLaptop, box: LuBox,
};

export function Icon({ name, className }) {
  const Component = ICONS[name];
  if (Component) return <Component aria-hidden="true" className={className} />;
  // Letter mark for GatePredict; swap for the real logo when available
  return (
    <span aria-hidden="true" className={`grid place-items-center rounded-full border-2 border-current font-bold ${className}`}>G</span>
  );
}

/** Soft background made from the element's own text colour, so it follows the theme. */
export const tint = { background: "color-mix(in srgb, currentColor 15%, transparent)" };
