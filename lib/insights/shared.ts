// Types and helpers that are safe to import from client components.
import type { TocItem } from "@/lib/insights/html";

export type InsightCover = { src: string; alt: string };

export type InsightSummary = {
  slug: string;
  title: string;
  excerpt: string;
  /** Display label, e.g. "Event Planning"; null when the post has none */
  category: string | null;
  /** ISO date the post was published */
  date: string;
  readingMinutes: number;
  cover: InsightCover | null;
};

/** One page of the API's pagination. */
export type InsightPage = {
  items: InsightSummary[];
  currentPage: number;
  totalPages: number;
  /** All published posts */
  total: number;
  /** 1-based position of this page's first article, for "Showing 11–19 of 102" */
  from: number;
};

export type Insight = InsightSummary & {
  updated: string;
  /** Cleaned article HTML (see lib/insights/html.ts) */
  html: string;
  toc: TocItem[];
};

/** Posts to read next: same category first, then the most recent. */
export function relatedInsights(all: InsightSummary[], current: InsightSummary, count = 3) {
  const others = all.filter((p) => p.slug !== current.slug);
  const same = current.category ? others.filter((p) => p.category === current.category) : [];
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, count);
}

export const formatInsightDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
