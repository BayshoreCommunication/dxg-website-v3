// Types and helpers that are safe to import from client components.
import type { TocItem } from "@/lib/insights/html";

export type InsightCover = { src: string; alt: string };

/**
 * Blog categories = DXG's eight services (client: categorise the blog by what DXG does), in the
 * Shape → Produce → Support order used across the site. Ids match the service page slugs.
 */
export const INSIGHT_CATEGORIES = [
  { id: "event-creative-experience-design", label: "Event Creative & Experience Design" },
  { id: "event-content-production", label: "Event Content Production" },
  { id: "attendee-engagement", label: "Attendee Engagement" },
  { id: "event-production-management", label: "Event Production Management" },
  { id: "audiovisual-production", label: "Audiovisual Production" },
  { id: "hybrid-virtual-event-production", label: "Hybrid & Virtual Event Production" },
  { id: "event-videography-photography", label: "Event Videography & Photography" },
  { id: "meeting-planning-support", label: "Meeting Planning Support" },
] as const;

export type InsightCategoryId = (typeof INSIGHT_CATEGORIES)[number]["id"];

export const insightCategory = (id: string) => INSIGHT_CATEGORIES.find((c) => c.id === id);

/** Category listing: page 1 at /insights/category/{id}, then /insights/category/{id}/page/N. */
export const insightCategoryPath = (id: InsightCategoryId) => `/insights/category/${id}`;

export type InsightSummary = {
  slug: string;
  title: string;
  excerpt: string;
  /** Service category (see INSIGHT_CATEGORIES) */
  categoryId: InsightCategoryId;
  /** Its display label, e.g. "Audiovisual Production" */
  category: string;
  /** ISO date the post was published */
  date: string;
  readingMinutes: number;
  cover: InsightCover | null;
};

/** One page of articles (all posts, or one category). */
export type InsightPage = {
  items: InsightSummary[];
  currentPage: number;
  totalPages: number;
  /** All published posts in this listing */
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
  const same = others.filter((p) => p.categoryId === current.categoryId);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, count);
}

export const formatInsightDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
