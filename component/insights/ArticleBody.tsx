import ArticleShare from "@/component/insights/ArticleShare";
import ArticleToc from "@/component/insights/ArticleToc";
import ReadingProgress from "@/component/insights/ReadingProgress";
import Button from "@/component/ui/Button";
import { ctaLinks } from "@/config/site";
import type { Insight } from "@/lib/insights/shared";

// Article in the site container (same edges as every other page): the text fills the column up to
// a 320px sticky sidebar ("On this page" + Share), then a closing CTA. On mobile the sidebar follows.
export default function ArticleBody({ insight, url }: { insight: Insight; url: string }) {
  const hasToc = insight.toc.length >= 3;

  return (
    <section aria-label="Article" className="bg-background pt-6 pb-10 md:pt-8 md:pb-12 lg:pb-14">
      <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-24">
        <ReadingProgress className="flex min-w-0 flex-col gap-10 md:gap-12">
          <div
            className="insight-prose"
            // Cleaned by renderArticleHtml (allow-listed tags, no inline styles or scripts).
            dangerouslySetInnerHTML={{ __html: insight.html }}
          />

          {/* Closing CTA */}
          <div className="relative isolate flex flex-col gap-6 overflow-hidden rounded-card border border-primary/40 bg-card bg-[linear-gradient(100deg,transparent_25%,rgb(0_131_213/0.3))] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
              <p className="type-eyebrow text-primary">Planning an event?</p>
              <p className="max-w-[460px] type-card-title-l text-foreground">
                Walk through your goals and program with a producer before anything is quoted.
              </p>
            </div>
            <Button href={ctaLinks.producer} variant="primary" size="md" arrow className="shrink-0 self-start md:self-auto">
              Talk to a Producer
            </Button>
          </div>
        </ReadingProgress>

        <aside className="flex flex-col gap-10 lg:sticky lg:top-28 lg:max-h-[calc(100svh-8rem)] lg:self-start">
          {hasToc && (
            <div className="hidden min-h-0 lg:flex lg:flex-col">
              <ArticleToc items={insight.toc} />
            </div>
          )}
          <ArticleShare url={url} title={insight.title} />
        </aside>
      </div>
    </section>
  );
}
