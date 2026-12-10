import { cacheLife, cacheTag } from "next/cache";
import { insightCoverOverrides } from "@/config/insights";
import { categorize } from "@/lib/insights/categories";
import { htmlToText, renderArticleHtml } from "@/lib/insights/html";
import {
  INSIGHT_CATEGORIES,
  type Insight,
  type InsightCategoryId,
  type InsightCover,
  type InsightPage,
  type InsightSummary,
} from "@/lib/insights/shared";

export * from "@/lib/insights/shared";

// Blog posts come from the DXG dashboard API (same CMS as the old site).
//   GET {API}?page=&limit=   → { data: Post[], pagination }
//   GET {API}/{slug}         → { data: Post }   (404 → { error })
const API = process.env.BLOG_API_URL ?? "https://backend-dxgwebsite.vercel.app/site/blog";

/** Every cached insight read carries this tag: `revalidateTag("insights")` refreshes them all. */
export const INSIGHTS_TAG = "insights";

type ApiImage = {
  image?: { url?: string; public_id?: string };
  altText?: string;
  imageTitle?: string;
};

type ApiPost = {
  _id: string;
  title: string;
  slug: string;
  body?: string;
  metaDescription?: string;
  featuredImage?: ApiImage;
  published?: boolean;
  createdAt: string;
  updatedAt?: string;
};

type ApiList = {
  data: ApiPost[];
  pagination: { currentPage: number; totalPages: number; totalBlogs: number; limit: number };
};

const WORDS_PER_MINUTE = 225;

/** Covers stored inline as base64 are served by /insights/[slug]/cover so pages stay light. */
const coverOf = (post: ApiPost): InsightCover | null => {
  const override = insightCoverOverrides[post.slug];
  if (override) return override;
  const url = post.featuredImage?.image?.url;
  if (!url) return null;
  const alt = (post.featuredImage?.altText || post.title).replace(/_/g, ":").trim();
  if (url.startsWith("data:image/")) return { src: `/insights/${post.slug}/cover`, alt };
  if (url.startsWith("https://")) return { src: url, alt };
  return null;
};

const clip = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
};

function toSummary(post: ApiPost, bodyText = htmlToText(post.body ?? "")): InsightSummary {
  const words = bodyText ? bodyText.split(" ").length : 0;
  return {
    slug: post.slug,
    title: post.title.trim(),
    excerpt: clip(post.metaDescription?.trim() || bodyText, 200),
    ...categorize(post.slug, post.title.trim()),
    date: post.createdAt,
    readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    cover: coverOf(post),
  };
}

const ATTEMPTS = 3;

async function request<T>(url: string): Promise<T | null> {
  // The API is slow on big pages and occasionally drops a connection: time out and retry.
  for (let attempt = 1; ; attempt++) {
    try {
      // Responses can be several MB (bodies + base64 images), more than the fetch cache keeps;
      // the `use cache` functions below cache the small mapped result instead.
      const res = await fetch(url, {
        cache: "no-store",
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(45_000),
      });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`Blog API responded ${res.status} for ${url}`);
      return (await res.json()) as T;
    } catch (error) {
      if (attempt >= ATTEMPTS) throw error;
      await new Promise((resolve) => setTimeout(resolve, 800 * attempt));
    }
  }
}

const PAGE_SIZE = 25;

/** All published posts, newest first. */
export async function getInsights(): Promise<InsightSummary[]> {
  "use cache";
  cacheTag(INSIGHTS_TAG);

  try {
    // One tiny request for the total, then every page in parallel.
    const head = await request<ApiList>(`${API}?page=1&limit=1`);
    const pages = Math.ceil((head?.pagination.totalBlogs ?? 0) / PAGE_SIZE);
    const lists = await Promise.all(
      Array.from({ length: pages }, (_, i) => request<ApiList>(`${API}?page=${i + 1}&limit=${PAGE_SIZE}`)),
    );

    cacheLife("hours");
    const seen = new Set<string>();
    return lists
      .flatMap((l) => l?.data ?? [])
      .filter((p) => p.published !== false && p.slug && !seen.has(p.slug) && seen.add(p.slug))
      .map((p) => toSummary(p))
      .sort((a, b) => b.date.localeCompare(a.date));
  } catch (error) {
    // At runtime, throwing keeps serving the last good copy. During a build it would fail the
    // whole deploy, so ship an empty list instead and try the API again within minutes.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.error("[insights] Blog API unreachable during build, rendering without posts:", error);
    cacheLife("minutes");
    return [];
  }
}

/**
 * Articles per page on /insight. Page 1 shows 10 (the wide "Latest" card + a 3×3 grid);
 * every later page shows 9 (a full 3×3 grid).
 */
export const FIRST_PAGE_SIZE = 10;
export const PAGE_SIZE_AFTER_FIRST = 9;

/** Position of page `page`'s first article in the full, newest-first list (0-based). */
const offsetOf = (page: number) => (page <= 1 ? 0 : FIRST_PAGE_SIZE + (page - 2) * PAGE_SIZE_AFTER_FIRST);
const sizeOf = (page: number) => (page <= 1 ? FIRST_PAGE_SIZE : PAGE_SIZE_AFTER_FIRST);
const pageCount = (total: number) =>
  total <= 0 ? 0 : total <= FIRST_PAGE_SIZE ? 1 : 1 + Math.ceil((total - FIRST_PAGE_SIZE) / PAGE_SIZE_AFTER_FIRST);

/** Page `page` of a list that is already loaded (a category), with the same 10 / 9 split. */
function slicePage(list: InsightSummary[], page: number): InsightPage {
  const offset = offsetOf(page);
  return {
    items: list.slice(offset, offset + sizeOf(page)),
    currentPage: page,
    totalPages: pageCount(list.length),
    total: list.length,
    from: offset + 1,
  };
}

/** One page of a category's posts, newest first. The API can't filter, so this reads the full list. */
export async function getInsightsCategoryPage(category: InsightCategoryId, page: number): Promise<InsightPage> {
  return slicePage(
    (await getInsights()).filter((p) => p.categoryId === category),
    page,
  );
}

/** Number of posts in each category, in INSIGHT_CATEGORIES order (empty categories included). */
export async function getInsightCategoryCounts(): Promise<{ id: InsightCategoryId; label: string; count: number }[]> {
  const all = await getInsights();
  return INSIGHT_CATEGORIES.map((c) => ({ ...c, count: all.filter((p) => p.categoryId === c.id).length }));
}

/**
 * One page of posts, read through the API's own pagination (`?page=&limit=`).
 * The API has no offset parameter, so a page whose range doesn't line up with the API's pages
 * reads the (at most two) API pages that cover it and keeps its slice: page N ≥ 2 reads API
 * pages N and N+1 at limit 9. Both requests run in parallel and the result is cached.
 */
export async function getInsightsPage(page: number): Promise<InsightPage> {
  "use cache";
  cacheTag(INSIGHTS_TAG);

  try {
    const offset = offsetOf(page);
    const size = sizeOf(page);
    const first = Math.floor(offset / size) + 1;
    const last = Math.floor((offset + size - 1) / size) + 1;
    const lists = await Promise.all(
      Array.from({ length: last - first + 1 }, (_, i) => request<ApiList>(`${API}?page=${first + i}&limit=${size}`)),
    );

    const total = lists[0]?.pagination.totalBlogs ?? 0;
    const start = offset - (first - 1) * size;
    const items = lists
      .flatMap((l) => l?.data ?? [])
      .slice(start, start + size)
      .filter((x) => x.published !== false && x.slug)
      .map((x) => toSummary(x));

    cacheLife("hours");
    return { items, currentPage: page, totalPages: pageCount(total), total, from: offset + 1 };
  } catch (error) {
    // Same build-time safety net as getInsights().
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.error(`[insights] Blog API unreachable during build (page ${page}):`, error);
    cacheLife("minutes");
    return { items: [], currentPage: page, totalPages: 0, total: 0, from: 1 };
  }
}

async function getRawInsight(slug: string): Promise<ApiPost | null> {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const res = await request<{ data?: ApiPost }>(`${API}/${encodeURIComponent(slug)}`);
  const post = res?.data;
  return post && post.published !== false ? post : null;
}

/** One post with its cleaned article HTML, or null when it doesn't exist. */
export async function getInsight(slug: string): Promise<Insight | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(INSIGHTS_TAG, `insight:${slug}`);

  const [post, all] = await Promise.all([getRawInsight(slug), getInsights()]);
  if (!post) return null;

  const { html, toc } = renderArticleHtml(post.body ?? "", new Set(all.map((p) => p.slug)));
  return {
    ...toSummary(post, htmlToText(html)),
    updated: post.updatedAt ?? post.createdAt,
    html,
    toc,
  };
}

/** The base64 cover of a post, decoded, for the /insights/[slug]/cover route. */
export async function getInsightCover(slug: string): Promise<{ type: string; bytes: Uint8Array } | null> {
  "use cache";
  cacheLife("days");
  cacheTag(INSIGHTS_TAG, `insight:${slug}`);

  const url = (await getRawInsight(slug))?.featuredImage?.image?.url;
  const m = url?.match(/^data:(image\/[a-z+]+);base64,(.+)$/);
  if (!m) return null;
  return { type: m[1], bytes: new Uint8Array(Buffer.from(m[2], "base64")) };
}
