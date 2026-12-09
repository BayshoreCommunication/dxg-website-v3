"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { duration, ease } from "@/lib/motion";

export type InsightsFilter = "all" | "blog" | "podcast";

export const insightsFilters: { value: InsightsFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "blog", label: "Blog" },
  { value: "podcast", label: "Podcast" },
];

export const insightsGridClass = "grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6";

/** The All / Blog / Podcast pills. Without `onSelect` they render inert (used by the loading skeleton). */
export function InsightsFilterPills({
  active,
  onSelect,
}: {
  active: InsightsFilter;
  onSelect?: (value: InsightsFilter) => void;
}) {
  return (
    <div role="tablist" aria-label="Filter insights" className="flex justify-center gap-3 md:justify-start">
      {insightsFilters.map((f) => {
        const selected = active === f.value;
        return (
          <button
            key={f.value}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={!onSelect}
            onClick={() => onSelect?.(f.value)}
            className={`h-10 rounded-full px-[18px] type-button-s transition-colors ${
              selected
                ? "bg-foreground text-background"
                : "border border-border text-foreground hover:border-outline-button"
            }`}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}

// Home "Insights" tabs (client request): All = the newest posts + the podcast card, Blog = posts only,
// Podcast = the podcast card. The cards are rendered on the server and passed in.
export default function InsightsTabs({
  posts,
  podcast,
  allPostCount,
}: {
  posts: React.ReactNode[];
  podcast: React.ReactNode;
  /** how many posts sit beside the podcast card under "All" */
  allPostCount: number;
}) {
  const [filter, setFilter] = useState<InsightsFilter>("all");

  const cards =
    filter === "podcast" ? [podcast] : filter === "blog" ? posts : [...posts.slice(0, allPostCount), podcast];

  return (
    <div className="flex flex-col gap-8">
      <InsightsFilterPills active={filter} onSelect={setFilter} />

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={filter}
          role="tabpanel"
          className={insightsGridClass}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: duration.fast, ease: ease.outExpo }}
        >
          {cards.map((card, i) => (
            <li key={i}>{card}</li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
