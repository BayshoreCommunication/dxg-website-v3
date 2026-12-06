import type { Metadata } from "next";
import CapabilitiesHero from "@/component/capabilities/CapabilitiesHero";
import OutcomesSection from "@/component/capabilities/OutcomesSection";
import ServicesSection from "@/component/capabilities/ServicesSection";
import StrategyCtaSection from "@/component/capabilities/StrategyCtaSection";
import TrustedBySection from "@/component/home/TrustedBySection";

const description =
  "Event creative, content, production management, audiovisual, hybrid and virtual production, videography and meeting planning support: eight ways DXG supports planners.";

export const metadata: Metadata = {
  title: "Capabilities",
  description,
  alternates: { canonical: "/capabilities" },
  openGraph: { title: "Capabilities | DXG", description, url: "/capabilities" },
};

export default function CapabilitiesPage() {
  return (
    <>
      <CapabilitiesHero />
      <ServicesSection />
      <OutcomesSection />
      <TrustedBySection showLabel />
      <StrategyCtaSection />
    </>
  );
}
