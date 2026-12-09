import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import InsightsGridSkeleton from "@/component/insights/InsightsGridSkeleton";
import InsightsHero from "@/component/insights/InsightsHero";
import InsightsSection from "@/component/insights/InsightsSection";
import StrategyCtaSection from "@/component/shared/StrategyCtaSection";
import { getInsightCategoryCounts, getInsights, getInsightsCategoryPage } from "@/lib/insights";
import { INSIGHT_CATEGORIES, insightCategory, insightCategoryPath } from "@/lib/insights/shared";

// One listing per DXG service (see lib/insights/categories.ts); later pages at ./page/[page].
export function generateStaticParams() {
  return INSIGHT_CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/insights/category/[category]">): Promise<Metadata> {
  const category = insightCategory((await params).category);
  if (!category) return {};
  const path = insightCategoryPath(category.id);
  const description = `${category.label}: practical insights for meeting planners from the DXG team.`;
  return {
    title: `${category.label} Insights`,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${category.label} Insights | DXG`, description, url: path },
  };
}

async function CategoryListing({ params }: Pick<PageProps<"/insights/category/[category]">, "params">) {
  const category = insightCategory((await params).category);
  if (!category) notFound();

  const [page, categories] = await Promise.all([
    getInsightsCategoryPage(category.id, 1),
    getInsightCategoryCounts(),
  ]);
  const allCount = categories.reduce((sum, c) => sum + c.count, 0);

  return <InsightsSection page={page} categories={categories} allCount={allCount} category={category.id} />;
}

async function Hero() {
  const all = await getInsights();
  return <InsightsHero count={all.length} />;
}

export default function InsightsCategoryPage({ params }: PageProps<"/insights/category/[category]">) {
  return (
    <>
      <Hero />
      <Suspense fallback={<InsightsGridSkeleton />}>
        <CategoryListing params={params} />
      </Suspense>
      <StrategyCtaSection />
    </>
  );
}
