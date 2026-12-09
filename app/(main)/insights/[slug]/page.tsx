import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ArticleBody from "@/component/insights/ArticleBody";
import ArticleHero from "@/component/insights/ArticleHero";
import ArticleSkeleton from "@/component/insights/ArticleSkeleton";
import RelatedInsights from "@/component/insights/RelatedInsights";
import StrategyCtaSection from "@/component/shared/StrategyCtaSection";
import { siteName, siteUrl } from "@/config/site";
import { getInsight, getInsights, relatedInsights } from "@/lib/insights";

// The newest posts are prerendered at build; older and new posts render on their first visit
// and are cached from then on (ISR). Cache Components needs at least one param to validate the route.
const PRERENDER = 30;

export async function generateStaticParams() {
  const insights = await getInsights();
  const slugs = insights.slice(0, PRERENDER).map(({ slug }) => ({ slug }));
  return slugs.length > 0 ? slugs : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight) return { title: "Article not found" };

  const path = `/insights/${insight.slug}`;
  const images = insight.cover ? [{ url: insight.cover.src, width: 750, height: 383, alt: insight.cover.alt }] : undefined;
  return {
    title: insight.title,
    description: insight.excerpt,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: insight.title,
      description: insight.excerpt,
      url: path,
      publishedTime: insight.date,
      modifiedTime: insight.updated,
      images,
    },
    twitter: { title: insight.title, description: insight.excerpt, images },
  };
}

async function Article({ params }: Pick<PageProps<"/insights/[slug]">, "params">) {
  const { slug } = await params;
  const [insight, all] = await Promise.all([getInsight(slug), getInsights()]);
  if (!insight) notFound();

  const url = `${siteUrl}/insights/${insight.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: insight.title,
    description: insight.excerpt,
    datePublished: insight.date,
    dateModified: insight.updated,
    mainEntityOfPage: url,
    image: insight.cover ? new URL(insight.cover.src, siteUrl).toString() : undefined,
    author: { "@type": "Organization", name: siteName, url: siteUrl },
    publisher: { "@type": "Organization", name: siteName, url: siteUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ArticleHero insight={insight} />
      <ArticleBody insight={insight} url={url} />
      <RelatedInsights insights={relatedInsights(all, insight)} />
    </>
  );
}

// Params are read inside Suspense so a post that wasn't prerendered gets the page shell instantly
// and streams in (then is cached). An unknown slug streams the 404 page with a noindex tag.
export default function InsightArticlePage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <>
      <Suspense fallback={<ArticleSkeleton />}>
        <Article params={params} />
      </Suspense>
      <StrategyCtaSection />
    </>
  );
}
