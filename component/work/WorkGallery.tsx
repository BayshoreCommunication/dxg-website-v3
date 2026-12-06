"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Reveal from "@/component/motion/Reveal";
import Button from "@/component/ui/Button";
import WorkCard from "@/component/work/WorkCard";
import { ctaLinks } from "@/config/site";
import { workCategories, workShowcases, type WorkCategory } from "@/config/work";
import { duration, ease } from "@/lib/motion";

type Filter = "all" | WorkCategory;

const chipBase =
  "inline-flex h-[42px] items-center rounded-full border px-[18px] type-button-s whitespace-nowrap transition-colors duration-300";

// Figma: Work → Case Study Section (padding 32/128, gap 40). Filter Bar (pill tabs left,
// "Showing N Event Showcases" right) above a 3-column grid of Work Cards, gap 24.
export default function WorkGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? workShowcases : workShowcases.filter((w) => w.category === filter);
  const activeLabel = workCategories.find((c) => c.id === filter)?.label;

  const chips: { id: Filter; label: string }[] = [
    { id: "all", label: `All ${workShowcases.length}` },
    ...workCategories,
  ];

  return (
    <section aria-labelledby="work-grid-heading" className="bg-background pb-12 md:pb-16 lg:pb-20">
      <h2 id="work-grid-heading" className="sr-only">
        Event showcases
      </h2>

      <div className="site-container flex flex-col gap-8 md:gap-10">
        {/* Filter Bar */}
        <Reveal
          delay={0.6}
          y={12}
          className="flex flex-col items-center gap-4 md:items-start lg:flex-row lg:items-center lg:justify-between lg:gap-6"
        >
          <div role="group" aria-label="Filter by event type" className="flex flex-wrap justify-center gap-2 md:justify-start">
            {chips.map((chip) => {
              const active = chip.id === filter;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(chip.id)}
                  className={`${chipBase} ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-chip-border text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="type-caption whitespace-nowrap text-muted-foreground tabular-nums">
            Showing {shown.length} Event Showcase{shown.length === 1 ? "" : "s"}
          </p>
        </Reveal>

        {/* Case Study Grid — cards slide into their new slots when the filter changes */}
        {shown.length > 0 ? (
          <motion.ul layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((work, i) => (
                <motion.li
                  key={work.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: duration.base, ease: ease.outExpo }}
                >
                  <Reveal delay={0.08 * (i % 3)} className="h-full">
                    <WorkCard work={work} />
                  </Reveal>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.base, ease: ease.outExpo }}
            className="flex flex-col items-center gap-6 rounded-card border border-border bg-card px-6 py-12 text-center md:py-16"
          >
            <p className="max-w-120 type-body-l text-muted-foreground">
              No {activeLabel} showcases are published yet. Ask us about the {activeLabel?.toLowerCase()} events
              we&apos;ve produced.
            </p>
            <Button href={ctaLinks.producer} variant="primary" size="lg" arrow className="px-8">
              Let&apos;s Have a Conversation
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
