import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Card from "@/components/common/Card";
import { INTELLIGENCE_STREAMS as DATA } from "@/constants/howItWorks";
import { HowItWorksIcon } from "./icons";

/**
 * The Three Intelligence Streams linking to Prediction Intelligence, Truth Validation, and Social Intelligence.
 */
export default function IntelligenceStreamsCard() {
  return (
    <Card className="p-4 sm:p-5">
      <h2 className="mb-3 text-base font-bold text-textPrimary sm:text-lg">{DATA.title}</h2>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {DATA.items.map((stream) => (
          <Link key={stream.title} href={stream.href} className="group block min-w-0">
            <Card
              variant="neon"
              tone={stream.tone}
              size="md"
              className="relative flex h-full items-start gap-3.5 pr-8"
            >
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                style={{ backgroundColor: `${stream.color}24`, color: stream.color }}
              >
                <HowItWorksIcon name={stream.icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-textPrimary">{stream.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-textSecondary">
                  {stream.description}
                </p>
              </div>
              <LuArrowRight
                aria-hidden="true"
                className="absolute right-3.5 bottom-3.5 h-4 w-4 text-textSecondary transition-transform group-hover:translate-x-0.5 group-hover:text-textPrimary"
              />
            </Card>
          </Link>
        ))}
      </div>
    </Card>
  );
}
