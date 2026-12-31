import BigPictureCard from "@/components/pages/how-it-works/BigPictureCard";
import ExampleFlowCard from "@/components/pages/how-it-works/ExampleFlowCard";
import HowItWorksHeader from "@/components/pages/how-it-works/HowItWorksHeader";
import IntelligenceStreamsCard from "@/components/pages/how-it-works/IntelligenceStreamsCard";
import ResultBannerCard from "@/components/pages/how-it-works/ResultBannerCard";
import StepByStepCard from "@/components/pages/how-it-works/StepByStepCard";
import TrustTransparencyCard from "@/components/pages/how-it-works/TrustTransparencyCard";

export const metadata = {
  title: "How EdgeMarket Works | EdgeMarket",
  description:
    "A simple, verifiable process that turns human insight into trusted, on-chain intelligence for a more open and informed world.",
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-4 px-4 pt-4 pb-8 sm:px-6 xl:px-8">
      <HowItWorksHeader />
      <BigPictureCard />
      <StepByStepCard />
      <IntelligenceStreamsCard />
      <ExampleFlowCard />
      <TrustTransparencyCard />
      <ResultBannerCard />
    </div>
  );
}
