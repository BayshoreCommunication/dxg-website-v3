import Image from "next/image";
import Link from "next/link";
import { formatInsightDate, type InsightSummary } from "@/lib/insights/shared";

export const insightHref = (slug: string) => `/insight/${slug}`;

export function ArrowRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** "April 7, 2026 · 6 min read" */
export function InsightMeta({ insight, className = "" }: { insight: InsightSummary; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 type-caption text-muted-foreground ${className}`}>
      <time dateTime={insight.date}>{formatInsightDate(insight.date)}</time>
      <span aria-hidden="true" className="size-1 rounded-full bg-primary/70" />
      <span>{insight.readingMinutes} min read</span>
    </p>
  );
}

/** Cover photo at the CMS's native 750×383 ratio, so the DXG badge in the corner is never cropped. */
export function InsightCover({
  insight,
  sizes,
  priority = false,
  className = "",
}: {
  insight: InsightSummary;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[750/383] overflow-hidden bg-surface ${className}`}>
      {insight.cover ? (
        <Image
          src={insight.cover.src}
          alt={insight.cover.alt}
          fill
          preload={priority}
          quality={90}
          sizes={sizes}
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_80%_10%,rgb(31_188_234/0.25),transparent_70%)]"
        />
      )}
    </div>
  );
}

// Grid card — same shell as the Work card (card fill, radius 20, border that turns cyan on hover).
// The whole card is clickable (the title link stretches over it).
export function InsightCard({ insight }: { insight: InsightSummary }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-card transition-colors duration-300 hover:border-primary-border-hover">
      <InsightCover
        insight={insight}
        sizes="(min-width: 1920px) 460px, (min-width: 1280px) 384px, (min-width: 1024px) 310px, (min-width: 768px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="type-eyebrow text-primary">{insight.category ?? "Blog"}</p>
        <h3 className="line-clamp-3 type-card-title-l text-foreground transition-colors duration-300 group-hover:text-primary">
          <Link href={insightHref(insight.slug)} className="after:absolute after:inset-0 after:content-['']">
            {insight.title}
          </Link>
        </h3>
        <p className="line-clamp-3 type-body-s text-muted-foreground">{insight.excerpt}</p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5">
          <InsightMeta insight={insight} />
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-chip-border text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
          >
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}

// Latest post — wide card: cover on the left, copy on the right (stacked on mobile).
export function FeaturedInsightCard({ insight }: { insight: InsightSummary }) {
  return (
    <article className="group relative isolate grid overflow-hidden rounded-feature border border-border bg-card bg-[linear-gradient(225deg,rgb(31_188_234/0.12),transparent_45%)] transition-colors duration-300 hover:border-primary-border-hover lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <InsightCover
        insight={insight}
        priority
        sizes="(min-width: 1920px) 790px, (min-width: 1280px) 655px, (min-width: 1024px) 525px, 100vw"
        className="lg:aspect-auto lg:min-h-full"
      />

      <div className="flex flex-col gap-5 p-6 sm:p-8 lg:justify-center lg:p-10 xl:p-12">
        <p className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-primary px-3 py-1 type-label-caps font-semibold text-primary-foreground">
            Latest
          </span>
          <span className="type-eyebrow text-primary">{insight.category ?? "Blog"}</span>
        </p>
        <h2 className="type-case-title text-foreground transition-colors duration-300 group-hover:text-primary">
          <Link href={insightHref(insight.slug)} className="after:absolute after:inset-0 after:content-['']">
            {insight.title}
          </Link>
        </h2>
        <p className="line-clamp-4 type-body-m text-muted-foreground">{insight.excerpt}</p>
        <InsightMeta insight={insight} />
        <span className="inline-flex items-center gap-2 pt-1 type-button-l text-primary transition-colors group-hover:text-primary-hover">
          Read article
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
