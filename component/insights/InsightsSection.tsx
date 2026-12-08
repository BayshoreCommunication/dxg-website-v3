import { FeaturedInsightCard, InsightCard } from "@/component/insights/InsightCard";
import InsightsPagination from "@/component/insights/InsightsPagination";
import Reveal from "@/component/motion/Reveal";
import type { InsightPage } from "@/lib/insights/shared";

// One page of articles: page 1 shows 10 (the newest as the wide feature card + a 3×3 grid),
// later pages 9 (a 3×3 grid), then numbered pagination.
export default function InsightsSection({ page }: { page: InsightPage }) {
  const { items, currentPage, totalPages, total, from } = page;
  const featured = currentPage === 1 ? items[0] : undefined;
  const grid = featured ? items.slice(1) : items;
  const to = from + items.length - 1;

  return (
    // No bottom padding: the Strategy CTA below brings its own top padding (~80px gap total).
    <section id="articles" aria-labelledby="insights-grid-heading" className="scroll-mt-24 bg-background">
      <h2 id="insights-grid-heading" className="sr-only">
        All articles{currentPage > 1 && `, page ${currentPage}`}
      </h2>

      <div className="site-container flex flex-col gap-8 md:gap-10">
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

            <InsightsPagination current={currentPage} total={totalPages} />
          </>
        )}
      </div>
    </section>
  );
}
