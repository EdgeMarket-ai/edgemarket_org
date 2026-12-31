import {
  LuBrain,
  LuChartColumn,
  LuCircleCheck,
  LuCpu,
  LuDatabase,
  LuGlobe,
  LuInfinity,
  LuLayers,
  LuLink,
  LuRocket,
  LuShieldCheck,
  LuSquarePen,
  LuTarget,
  LuUsers,
  LuZap,
} from "react-icons/lu";

const ICONS = {
  zap: LuZap,
  cpu: LuCpu,
  shieldCheck: LuShieldCheck,
  link: LuLink,
  users: LuUsers,
  brain: LuBrain,
  layers: LuLayers,
  squarePen: LuSquarePen,
  database: LuDatabase,
  globe: LuGlobe,
  bars: LuChartColumn,
  rocket: LuRocket,
  infinity: LuInfinity,
  target: LuTarget,
  checkCircle: LuCircleCheck,
};

export function HowItWorksIcon({ name, ...props }) {
  const Component = ICONS[name];
  return Component ? <Component aria-hidden="true" {...props} /> : null;
}
