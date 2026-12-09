import { InsightCard } from "@/component/insights/InsightCard";
import Reveal from "@/component/motion/Reveal";
import Button from "@/component/ui/Button";
import type { InsightSummary } from "@/lib/insights/shared";

export default function RelatedInsights({ insights }: { insights: InsightSummary[] }) {
  if (insights.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="bg-surface py-12 md:py-16 lg:py-20">
      <div className="site-container flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <Reveal className="flex flex-col items-center gap-6 md:items-start">
            <p className="type-eyebrow text-primary">Keep reading</p>
            <h2 id="related-heading" className="type-section-h2 text-foreground">
              More insights for <span className="text-primary">planners.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/insights" variant="outline" size="sm" arrow>
              All articles
            </Button>
          </Reveal>
        </div>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {insights.map((post, i) => (
            <li key={post.slug} className={i === 2 ? "md:hidden lg:block" : undefined}>
              <Reveal delay={0.08 * i} className="h-full">
                <InsightCard insight={post} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
