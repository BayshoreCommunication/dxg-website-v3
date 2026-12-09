import type { Metadata } from "next";
import InsightsHero from "@/component/insights/InsightsHero";
import InsightsSection from "@/component/insights/InsightsSection";
import StrategyCtaSection from "@/component/shared/StrategyCtaSection";
import { getInsightCategoryCounts, getInsightsPage } from "@/lib/insights";

const description =
  "Practical insights for meeting planners: tips, trends and strategies on event planning, production and audiovisual from the DXG team.";

export const metadata: Metadata = {
  title: "Insights",
  description,
  alternates: { canonical: "/insights" },
  openGraph: { title: "Insights | DXG", description, url: "/insights" },
};

// Page 1 of the API's pagination; pages 2+ live at /insights/page/[page].
export default async function InsightsPage() {
  const [page, categories] = await Promise.all([getInsightsPage(1), getInsightCategoryCounts()]);

  return (
    <>
      <InsightsHero count={page.total} />
      <InsightsSection page={page} categories={categories} allCount={page.total} />
      <StrategyCtaSection />
    </>
  );
}
