import { FeaturedInsightCard, InsightCard } from "@/component/insights/InsightCard";
import InsightsCategoryNav from "@/component/insights/InsightsCategoryNav";
import InsightsPagination from "@/component/insights/InsightsPagination";
import Reveal from "@/component/motion/Reveal";
import {
  insightCategory,
  insightCategoryPath,
  type InsightCategoryId,
  type InsightPage,
} from "@/lib/insights/shared";

// One page of articles: category chips, then page 1 shows 10 (the newest as the wide feature
// card + a 3×3 grid), later pages 9 (a 3×3 grid), then numbered pagination.
// `category` set = a category listing (/insights/category/{id}); unset = all articles.
export default function InsightsSection({
  page,
  categories,
  allCount,
  category,
}: {
  page: InsightPage;
  categories: { id: InsightCategoryId; label: string; count: number }[];
  /** total across every category, for the "All" chip */
  allCount: number;
  category?: InsightCategoryId;
}) {
  const { items, currentPage, totalPages, total, from } = page;
  const label = category ? insightCategory(category)?.label : undefined;
  const featured = currentPage === 1 ? items[0] : undefined;
  const grid = featured ? items.slice(1) : items;
  const to = from + items.length - 1;

  return (
    // No bottom padding: the Strategy CTA below brings its own top padding (~80px gap total).
    <section id="articles" aria-labelledby="insights-grid-heading" className="scroll-mt-24 bg-background">
      <h2 id="insights-grid-heading" className="sr-only">
        {label ?? "All articles"}
        {currentPage > 1 && `, page ${currentPage}`}
      </h2>

      <div className="site-container flex flex-col gap-8 md:gap-10">
        <Reveal delay={0.5} y={12}>
          <InsightsCategoryNav categories={categories} total={allCount} active={category} />
        </Reveal>

        {items.length === 0 ? (
          <p className="rounded-card border border-border bg-card px-6 py-12 text-center type-body-l text-muted-foreground">
            New articles are on the way. Check back soon.
          </p>
        ) : (
          <>
            {featured && (
              <Reveal delay={0.6} y={16}>
                <FeaturedInsightCard insight={featured} />
              </Reveal>
            )}

            <p className="type-caption text-muted-foreground tabular-nums">
              Showing {from}–{to} of {total} articles
              {label && (
                <>
                  {" "}
                  in <span className="text-foreground">{label}</span>
                </>
              )}
            </p>

            <ul className="-mt-4 grid gap-5 md:-mt-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {grid.map((post, i) => (
                <li key={post.slug}>
                  <Reveal delay={0.08 * (i % 3)} className="h-full">
                    <InsightCard insight={post} />
                  </Reveal>
                </li>
              ))}
            </ul>

            <InsightsPagination
              current={currentPage}
              total={totalPages}
              base={category ? insightCategoryPath(category) : "/insights"}
            />
          </>
        )}
      </div>
    </section>
  );
}
