import type { Metadata } from "next";
import InsightsHero from "@/component/insights/InsightsHero";
import InsightsSection from "@/component/insights/InsightsSection";
import StrategyCtaSection from "@/component/shared/StrategyCtaSection";
import { getInsightsPage } from "@/lib/insights";

const description =
  "Practical insights for meeting planners: tips, trends and strategies on event planning, production and audiovisual from the DXG team.";

export const metadata: Metadata = {
  title: "Insights",
  description,
  alternates: { canonical: "/insight" },
  openGraph: { title: "Insights | DXG", description, url: "/insight" },
};

// Page 1 of the API's pagination; pages 2+ live at /insight/page/[page].
export default async function InsightsPage() {
  const page = await getInsightsPage(1);

  return (
    <>
      <InsightsHero count={page.total} />
      <InsightsSection page={page} />
      <StrategyCtaSection />
    </>
  );
}
