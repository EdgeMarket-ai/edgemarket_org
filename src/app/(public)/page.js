import SectionWrapper from "@/components/layout/SectionWrapper";
import EcosystemSection from "@/components/pages/home/EcosystemSection";
import HeroSection from "@/components/pages/home/HeroSection";
import PartnerCta from "@/components/pages/home/PartnerCta";
import PillarsSection from "@/components/pages/home/PillarsSection";
import PowerFeatures from "@/components/pages/home/PowerFeatures";
import VerifiableStrip from "@/components/pages/home/VerifiableStrip";

export default function HomePage() {
  return (
    <div className="pb-6">
      <SectionWrapper className="edge-hero-glow relative overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-10">
        <HeroSection />
      </SectionWrapper>
      <PowerFeatures />
      <PillarsSection />
      <EcosystemSection />
      <VerifiableStrip />
      <PartnerCta />
    </div>
  );
}
