import type { Metadata } from "next";
import AboutHero from "@/component/about/AboutHero";
import HowWeWorkSection from "@/component/about/HowWeWorkSection";
import LeadershipSection from "@/component/about/LeadershipSection";
import TeamExperienceSection from "@/component/about/TeamExperienceSection";
import StrategyCtaSection from "@/component/shared/StrategyCtaSection";

const description =
  "DXG is an audiovisual production agency led by producers. One producer from first call to final session, pricing you understand, and a leadership team that works as an extension of yours.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About | DXG", description, url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <HowWeWorkSection />
      <TeamExperienceSection />
      <LeadershipSection />
      <StrategyCtaSection />
    </>
  );
}
