import { FaBitcoin } from "react-icons/fa6";
import {
  LuBadgeCheck,
  LuBox,
  LuChartColumn,
  LuCircleCheck,
  LuCpu,
  LuDatabase,
  LuGlobe,
  LuLandmark,
  LuLayers,
  LuLink,
  LuMessageSquare,
  LuShieldCheck,
  LuTarget,
  LuUsers,
} from "react-icons/lu";

const ICONS = {
  checkCircle: LuCircleCheck,
  badgeCheck: LuBadgeCheck,
  shieldCheck: LuShieldCheck,
  users: LuUsers,
  link: LuLink,
  layers: LuLayers,
  target: LuTarget,
  bitcoin: FaBitcoin,
  bars: LuChartColumn,
  landmark: LuLandmark,
  cpu: LuCpu,
  globe: LuGlobe,
  chat: LuMessageSquare,
  database: LuDatabase,
  box: LuBox,
};

export function TruthIcon({ name, ...props }) {
  const Component = ICONS[name];
  return Component ? <Component aria-hidden="true" {...props} /> : null;
}
