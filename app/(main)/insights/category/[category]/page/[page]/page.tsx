import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import InsightsGridSkeleton from "@/component/insights/InsightsGridSkeleton";
import InsightsHero from "@/component/insights/InsightsHero";
import InsightsSection from "@/component/insights/InsightsSection";
import StrategyCtaSection from "@/component/shared/StrategyCtaSection";
import { getInsightCategoryCounts, getInsights, getInsightsCategoryPage } from "@/lib/insights";
import { insightCategory, insightCategoryPath } from "@/lib/insights/shared";

type Props = PageProps<"/insights/category/[category]/page/[page]">;

// Pages 2…N of every category that has more than one page.
export async function generateStaticParams() {
  const counts = await getInsightCategoryCounts();
  const params = await Promise.all(
    counts.map(async (c) => {
      const { totalPages } = await getInsightsCategoryPage(c.id, 1);
      return Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({
        category: c.id,
        page: String(i + 2),
      }));
    }),
  );
  const flat = params.flat();
  return flat.length > 0 ? flat : [{ category: counts[0]?.id ?? "event-production-management", page: "2" }];
}

const parsePage = (raw: string) => (/^\d{1,4}$/.test(raw) ? Number(raw) : NaN);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: id, page } = await params;
  const category = insightCategory(id);
  if (!category) return {};
  const n = parsePage(page);
  const path = `${insightCategoryPath(category.id)}/page/${n}`;
  return {
    title: `${category.label} Insights: Page ${n}`,
    description: `${category.label}: practical insights for meeting planners from the DXG team. Page ${n}.`,
    alternates: { canonical: path },
    openGraph: { title: `${category.label} Insights: Page ${n} | DXG`, url: path },
  };
}

async function CategoryArchive({ params }: Pick<Props, "params">) {
  const { category: id, page: raw } = await params;
  const category = insightCategory(id);
  if (!category) notFound();

  const n = parsePage(raw);
  if (n === 1) permanentRedirect(insightCategoryPath(category.id));
  if (!(n > 1)) notFound();

  const [page, categories] = await Promise.all([
    getInsightsCategoryPage(category.id, n),
    getInsightCategoryCounts(),
  ]);
  if (n > page.totalPages || page.items.length === 0) notFound();
  const allCount = categories.reduce((sum, c) => sum + c.count, 0);

  return <InsightsSection page={page} categories={categories} allCount={allCount} category={category.id} />;
}

async function Hero() {
  const all = await getInsights();
  return <InsightsHero count={all.length} />;
}

export default function InsightsCategoryArchivePage({ params }: Props) {
  return (
    <>
      <Hero />
      <Suspense fallback={<InsightsGridSkeleton />}>
        <CategoryArchive params={params} />
      </Suspense>
      <StrategyCtaSection />
    </>
  );
}
