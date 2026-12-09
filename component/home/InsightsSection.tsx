import { Suspense } from "react";
import PodcastComingSoonCard from "@/component/home/PodcastComingSoonCard";
import { InsightCard } from "@/component/insights/InsightCard";
import Reveal from "@/component/motion/Reveal";
import Button from "@/component/ui/Button";
import { HOME_BLOG_COUNT } from "@/config/insights";
import { getInsightsPage } from "@/lib/insights";

const gridClass = "grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6";
const cardReveal = "h-full";

// The newest posts from the blog API, then the podcast "Coming soon" card: three photo cards in
// one row (client: the text-only row below and the Blog/Podcast filter were confusing, removed).
async function LatestInsights() {
  const { items } = await getInsightsPage(1);
  const posts = items.slice(0, HOME_BLOG_COUNT);

  return (
    <ul className={gridClass}>
      {posts.map((post, i) => (
        <li key={post.slug}>
          <Reveal delay={0.08 * i} className={cardReveal}>
            <InsightCard insight={post} />
          </Reveal>
        </li>
      ))}
      <li>
        <Reveal delay={0.08 * posts.length} className={cardReveal}>
          <PodcastComingSoonCard />
        </Reveal>
      </li>
    </ul>
  );
}

function LatestInsightsSkeleton() {
  const pulse = "animate-pulse motion-reduce:animate-none";
  return (
    <ul aria-busy="true" aria-label="Loading articles" className={gridClass}>
      {Array.from({ length: HOME_BLOG_COUNT + 1 }, (_, i) => (
        <li key={i} className="overflow-hidden rounded-card border border-border bg-card">
          <div className={`aspect-[750/383] bg-surface ${pulse}`} />
          <div className="flex flex-col gap-4 p-6">
            <div className={`h-3 w-24 rounded-full bg-primary/20 ${pulse}`} />
            <div className={`h-5 w-full rounded-full bg-surface ${pulse}`} />
            <div className={`h-5 w-2/3 rounded-full bg-surface ${pulse}`} />
            <div className={`mt-4 h-3 w-40 rounded-full bg-surface ${pulse}`} />
          </div>
        </li>
      ))}
    </ul>
  );
}

// Figma: Homepage Desktop 1440 — V3 → "Insights Section" (surface background).
export default function InsightsSection() {
  return (
    <section aria-labelledby="insights-heading" className="bg-surface py-12 md:py-16 lg:py-20">
      <div className="site-container flex flex-col gap-8 md:gap-10">
        {/* Insights Header */}
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <Reveal className="flex flex-col items-center gap-6 md:items-start">
            <p className="type-eyebrow text-primary">Insights: Blog &amp; Podcast</p>
            <h2 id="insights-heading" className="type-section-h2 text-foreground">
              Practical insights for meeting
              <br className="hidden lg:block" /> <span className="text-primary">planners.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/insights" variant="outline" size="sm" arrow>
              All articles
            </Button>
          </Reveal>
        </div>

        <Suspense fallback={<LatestInsightsSkeleton />}>
          <LatestInsights />
        </Suspense>
      </div>
    </section>
  );
}
