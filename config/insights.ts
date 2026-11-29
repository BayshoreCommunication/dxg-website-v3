import type { StaticImageData } from "next/image";
// Placeholder images until the CMS is connected (Figma uses stock "TK" imagery here too).
import featuredImage from "@/public/assets/case-studies/avi-spl-sas-2025.jpg";
import podcastCover from "@/public/assets/case-studies/sepc-nashville-2026.jpg";

export type InsightType = "blog" | "podcast";

export type Insight = {
  slug: string;
  type: InsightType;
  /** e.g. "Planning", "Venues" — shown after the type in the eyebrow */
  topic?: string;
  title: string;
  summary: string;
  /** "TK min read" / "TK min" */
  duration: string;
  image?: StaticImageData;
  episode?: string;
  featured?: boolean;
};

// TODO: replace with CMS data. Copy mirrors the Figma placeholders ("TK").
export const insights: Insight[] = [
  {
    slug: "featured-blog-post",
    type: "blog",
    topic: "Featured",
    title: "Blog post title TK, pulled from CMS",
    summary: "Short summary TK, pulled from CMS.",
    duration: "TK min read",
    image: featuredImage,
    featured: true,
  },
  {
    slug: "podcast-episode",
    type: "podcast",
    title: "Podcast episode title TK, pulled from CMS",
    summary: "Short summary TK, pulled from CMS.",
    duration: "TK min",
    image: podcastCover,
    episode: "Episode TK",
    featured: true,
  },
  {
    slug: "blog-planning",
    type: "blog",
    topic: "Planning",
    title: "Blog post title TK, pulled from CMS",
    summary: "Short summary TK, pulled from CMS.",
    duration: "TK min read",
  },
  {
    slug: "podcast-latest",
    type: "podcast",
    title: "Podcast episode title TK, pulled from CMS",
    summary: "Short summary TK, pulled from CMS.",
    duration: "TK min",
  },
  {
    slug: "blog-venues",
    type: "blog",
    topic: "Venues",
    title: "Blog post title TK, pulled from CMS",
    summary: "Short summary TK, pulled from CMS.",
    duration: "TK min read",
  },
];

export const insightHref = (i: Insight) => `/insight/${i.slug}`;
export const insightEyebrow = (i: Insight) =>
  [i.type === "blog" ? "Blog" : "Podcast", i.topic].filter(Boolean).join(" · ");
