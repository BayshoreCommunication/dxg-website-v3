import type { Metadata } from "next";
import StrategyCtaSection from "@/component/shared/StrategyCtaSection";
import WorkGallery from "@/component/work/WorkGallery";
import WorkHero from "@/component/work/WorkHero";

const description =
  "General sessions, breakouts and conferences DXG has planned and produced for associations, corporations and non-profits across the U.S.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: { title: "Work | DXG", description, url: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <WorkGallery />
      <StrategyCtaSection />
    </>
  );
}
