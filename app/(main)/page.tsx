import CtaSection from "@/component/home/CtaSection";
import FeaturedWorkSection from "@/component/home/FeaturedWorkSection";
import HeroSection from "@/component/home/HeroSection";
import InsightsSection from "@/component/home/InsightsSection";
import TextBuildSection from "@/component/home/TextBuildSection";
import TrustedBySection from "@/component/home/TrustedBySection";
import WhatWeDoSection from "@/component/home/WhatWeDoSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TextBuildSection />
      <TrustedBySection />
      <FeaturedWorkSection />
      <WhatWeDoSection />
      <CtaSection />
      <InsightsSection />
    </>
  );
}
