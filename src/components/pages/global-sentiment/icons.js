import { FaBitcoin, FaEthereum, FaXTwitter } from "react-icons/fa6";
import {
  LuActivity, LuArrowDown, LuArrowUp, LuBox, LuBrain, LuChartColumn, LuChartLine, LuChartPie, LuClock,
  LuCpu, LuEllipsis, LuGamepad2, LuGlobe, LuLayers, LuMessageCircleMore, LuMonitor, LuRadio, LuScale,
  LuSend, LuShare2, LuSmile, LuThumbsDown, LuThumbsUp, LuTrendingUp, LuUsers,
} from "react-icons/lu";

export const ICONS = {
  pulse: LuActivity, layers: LuLayers, share: LuShare2, cpu: LuCpu, clock: LuClock, thumbUp: LuThumbsUp,
  thumbDown: LuThumbsDown, chat: LuMessageCircleMore, globe: LuGlobe, radio: LuRadio, bars: LuChartColumn,
  game: LuGamepad2, smile: LuSmile, chart: LuChartLine, scale: LuScale, more: LuEllipsis, monitor: LuMonitor,
  box: LuBox, pie: LuChartPie, x: FaXTwitter, send: LuSend, users: LuUsers, bitcoin: FaBitcoin,
  eth: FaEthereum, trend: LuTrendingUp, brain: LuBrain,
};

export function Icon({ name, ...props }) {
  const Component = ICONS[name];
  return Component ? <Component aria-hidden="true" {...props} /> : null;
}

export function Change({ up, children }) {
  const Arrow = up ? LuArrowUp : LuArrowDown;
  return (
    <span className={`inline-flex items-center gap-0.5 font-semibold ${up ? "text-[#22e55e]" : "text-[#ff4d5e]"}`}>
      <Arrow aria-hidden="true" className="h-3 w-3" />
      {children}
    </span>
  );
}
