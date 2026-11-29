"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FeaturedInsightCard, PodcastInsightCard, TextInsightCard } from "@/component/home/InsightCards";
import Reveal from "@/component/motion/Reveal";
import { insights, type InsightType } from "@/config/insights";
import { duration, ease } from "@/lib/motion";
import Button from "@/component/ui/Button";

type Filter = "all" | InsightType;
const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "blog", label: "Blog" },
  { value: "podcast", label: "Podcast" },
];

// Figma: Homepage Desktop 1440 — V3 → "Insights Section"
// surface background, padding 144/128; container gap 40; grid gap 48; rows gap 24.
export default function InsightsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = insights.filter((i) => filter === "all" || i.type === filter);

  const featuredBlog = visible.find((i) => i.featured && i.type === "blog");
  const featuredPodcast = visible.find((i) => i.featured && i.type === "podcast");
  const latest = visible.filter((i) => i !== featuredBlog && i !== featuredPodcast);

  const fade = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: duration.base, ease: ease.outExpo },
  };

  return (
    <section aria-labelledby="insights-heading" className="bg-surface py-12 md:py-16 lg:py-20">
      <div className="site-container flex flex-col gap-8 md:gap-10">
        {/* Insights Header */}
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <Reveal className="flex flex-col items-center gap-6 md:items-start">
            <p className="type-eyebrow text-primary">Insights — Blog &amp; Podcast</p>
            <h2 id="insights-heading" className="type-section-h2 text-foreground">
              Practical insights for meeting
              <br className="hidden lg:block" /> <span className="text-primary">planners.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/insight" variant="outline" size="sm" arrow>
              All articles
            </Button>
          </Reveal>
        </div>

        {/* Insight Filters */}
        <div role="tablist" aria-label="Filter insights" className="flex justify-center gap-3 md:justify-start">
          {filters.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.value)}
                className={`h-10 rounded-full px-[18px] type-button-s transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "border border-border text-foreground hover:border-outline-button"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Insights Grid */}
        <div className="flex flex-col gap-8 md:gap-10">
          <AnimatePresence mode="popLayout" initial={false}>
            {(featuredBlog || featuredPodcast) && (
              <motion.div
                key={`featured-${filter}`}
                {...fade}
                className={`grid gap-6 ${featuredBlog && featuredPodcast ? "lg:grid-cols-[2fr_1fr]" : ""}`}
              >
                {featuredBlog && <FeaturedInsightCard insight={featuredBlog} />}
                {featuredPodcast && (
                  <div className={featuredBlog ? "" : "lg:max-w-[376px]"}>
                    <PodcastInsightCard insight={featuredPodcast} />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="popLayout" initial={false}>
            {latest.length > 0 && (
              <motion.div key={`latest-${filter}`} {...fade} className="grid gap-6 md:grid-cols-3">
                {latest.map((i) => (
                  <TextInsightCard key={i.slug} insight={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
