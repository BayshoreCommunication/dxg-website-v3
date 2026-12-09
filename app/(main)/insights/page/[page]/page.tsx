import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import InsightsGridSkeleton from "@/component/insights/InsightsGridSkeleton";
import InsightsHero from "@/component/insights/InsightsHero";
import InsightsSection from "@/component/insights/InsightsSection";
import StrategyCtaSection from "@/component/shared/StrategyCtaSection";
import { getInsightCategoryCounts, getInsightsPage } from "@/lib/insights";

// Pages 2…N of the API's pagination. Page numbers added after the build render on first visit.
export async function generateStaticParams() {
  const { totalPages } = await getInsightsPage(1);
  const pages = Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
  return pages.length > 0 ? pages : [{ page: "2" }];
}

const parsePage = (raw: string) => (/^\d{1,4}$/.test(raw) ? Number(raw) : NaN);

export async function generateMetadata({ params }: PageProps<"/insights/page/[page]">): Promise<Metadata> {
  const n = parsePage((await params).page);
  const path = `/insights/page/${n}`;
  return {
    title: `Insights: Page ${n}`,
    description: `Practical insights for meeting planners from the DXG team. Page ${n} of the article archive.`,
    alternates: { canonical: path },
    openGraph: { title: `Insights: Page ${n} | DXG`, url: path },
  };
}

async function ArchivePage({ params }: Pick<PageProps<"/insights/page/[page]">, "params">) {
  const n = parsePage((await params).page);
  if (n === 1) permanentRedirect("/insights");
  if (!(n > 1)) notFound();

  const [page, categories] = await Promise.all([getInsightsPage(n), getInsightCategoryCounts()]);
  if (n > page.totalPages || page.items.length === 0) notFound();

  return <InsightsSection page={page} categories={categories} allCount={page.total} />;
}

async function Hero() {
  const { total } = await getInsightsPage(1);
  return <InsightsHero count={total} />;
}

// The hero is the same on every page, so it stays in the static shell; the page's
// articles (which depend on the URL) stream in behind a card skeleton.
export default function InsightsArchivePage({ params }: PageProps<"/insights/page/[page]">) {
  return (
    <>
      <Hero />
      <Suspense fallback={<InsightsGridSkeleton />}>
        <ArchivePage params={params} />
      </Suspense>
      <StrategyCtaSection />
    </>
  );
}
