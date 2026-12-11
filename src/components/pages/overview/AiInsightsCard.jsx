import Image from "next/image";
import { AI_INSIGHTS } from "@/constants/overview";
import DashboardPanel from "@/components/common/DashboardPanel";
import Illustration from "@/components/common/Illustration";

/**
 * AI-generated market summary with a glowing neural-network brain visual.
 */
export default function AiInsightsCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="ai-insights-title"
      title={AI_INSIGHTS.title}
      icon={<Illustration name="sparkles" tone="purple" size={32} className="-my-2 -ml-1 h-8 w-8" />}
      subtitle={AI_INSIGHTS.subtitle}
      footer={{ label: AI_INSIGHTS.footerLabel, href: AI_INSIGHTS.href }}
      className={className}
      bodyClassName="flex flex-col-reverse items-center gap-4 sm:flex-row sm:items-start sm:gap-2"
    >
      <p className="flex-1 text-xs leading-loose text-textSecondary">{AI_INSIGHTS.summary}</p>

      <div aria-hidden="true" className="pointer-events-none w-44 shrink-0 select-none sm:-mr-2 sm:w-40 2xl:w-52">
        <Image
          src={AI_INSIGHTS.image}
          alt=""
          width={1295}
          height={1214}
          sizes="(min-width: 1536px) 260px, 220px"
          className="edge-glow-image h-auto w-full scale-125"
        />
      </div>
    </DashboardPanel>
  );
}
