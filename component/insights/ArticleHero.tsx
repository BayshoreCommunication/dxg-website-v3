import Image from "next/image";
import Link from "next/link";
import { InsightMeta } from "@/component/insights/InsightCard";
import Reveal from "@/component/motion/Reveal";
import { insightCategoryPath, type Insight } from "@/lib/insights/shared";

// Article hero in the same language as the About / Capabilities heroes: the post's featured image
// fills the hero, darkened from the left so the copy reads, then fades into the page.
// Breadcrumb + eyebrow + headline + intro + byline, left aligned to the site container.
export default function ArticleHero({ insight }: { insight: Insight }) {
  return (
    <section
      aria-labelledby="article-heading"
      data-hero
      className="relative isolate -mt-20 flex min-h-[560px] items-end overflow-hidden bg-background pt-32 pb-10 md:-mt-24 md:min-h-[600px] md:pt-40 md:pb-12 lg:min-h-[640px]"
    >
      {insight.cover && (
        <Image
          src={insight.cover.src}
          alt={insight.cover.alt}
          fill
          preload
          quality={90}
          sizes="100vw"
          className="-z-20 object-cover object-[center_35%] opacity-80"
        />
      )}
      {/* Same overlay as the Contact hero on every page (client): solid black behind the copy (to 30%),
          easing out to 10% at the right edge. Mobile gets a flat wash. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/70 md:bg-transparent md:bg-[linear-gradient(90deg,#000_0%,#000_30%,rgb(0_0_0/0.65)_50%,rgb(0_0_0/0.25)_75%,rgb(0_0_0/0.1)_100%)]"
      />
      {/* Blue glow, top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_34.7%_48.7%_at_70.8%_28.2%,rgb(0_131_213/0.25)_0%,rgb(31_188_234/0.05)_48%,transparent_70%)]"
      />
      {/* Contact hero recipe: light shade under the navbar, fade into the page at the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.3)_0%,transparent_25%,transparent_70%,var(--color-background))]"
      />

      <div className="site-container flex flex-col items-center gap-6 text-center md:items-start md:text-left">
        {/* Breadcrumb */}
        <Reveal y={12} className="max-w-full">
          <nav aria-label="Breadcrumb">
            <ol className="flex min-w-0 items-center gap-2 type-label-caps text-muted-foreground">
              <li>
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/insights" className="transition-colors hover:text-foreground">
                  Insights
                </Link>
              </li>
              <li aria-hidden="true" className="hidden sm:block">
                /
              </li>
              <li aria-current="page" className="hidden min-w-0 truncate text-foreground sm:block md:max-w-[480px]">
                {insight.title}
              </li>
            </ol>
          </nav>
        </Reveal>

        <Reveal delay={0.05} y={12} className="flex flex-col items-center gap-6 md:items-start">
          <Link
            href={`${insightCategoryPath(insight.categoryId)}#articles`}
            className="type-eyebrow text-primary transition-colors hover:text-primary-hover"
          >
            {insight.category}
          </Link>
          <h1 id="article-heading" className="max-w-[880px] type-display-h1 text-balance text-foreground">
            {insight.title}
          </h1>
        </Reveal>

        <Reveal delay={0.12} className="flex flex-col items-center gap-5 md:items-start">
          {insight.excerpt && <p className="max-w-[640px] type-body-xl text-muted-foreground">{insight.excerpt}</p>}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:justify-start">
            <span className="flex items-center gap-2 type-caption text-foreground">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full bg-icon-tile type-label-caps font-semibold text-primary"
              >
                DXG
              </span>
              DXG Team
            </span>
            <span aria-hidden="true" className="h-4 w-px bg-border" />
            <InsightMeta insight={insight} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
