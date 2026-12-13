"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import PlayheadReveal from "@/component/motion/PlayheadReveal";
import Reveal from "@/component/motion/Reveal";
import BrandIconTile from "@/component/ui/BrandIconTile";
import { outcomes } from "@/config/capabilities";

// Same rhythm as the home "Led by Producers." headline (PlayheadReveal defaults).
const STEP = 0.045;
const LINE_PAUSE = 0.35;
const START = 0.25;

// Each word starts once the previous one has been written, so the three play as one sequence.
const startDelays = outcomes.map((_, i) =>
  outcomes.slice(0, i).reduce((t, o) => t + Array.from(o.word).length * STEP + LINE_PAUSE, START),
);

// Figma: Capabilities → "Outcomes". Header (eyebrow + H2 + body), then three ruled rows:
// 150px word left (last one in primary), short copy right.
export default function OutcomesSection() {
  const listRef = useRef<HTMLUListElement>(null);
  const inView = useInView(listRef, { once: true, amount: 0.35 });

  return (
    <section aria-labelledby="outcomes-heading" className="bg-background pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-10 lg:pb-20">
      <div className="site-container flex flex-col gap-8 md:gap-10 lg:gap-12">
        {/* Outcomes Header */}
        <Reveal className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
          <p className="type-eyebrow text-primary">Outcomes</p>
          <h2 id="outcomes-heading" className="type-section-h2 text-foreground">
            What Planners Get
            <br />
            <span className="text-primary">From Working With DXG</span>
          </h2>
          <p className="max-w-[580px] type-body-xl text-muted-foreground">
            We run the production side of your event along side your team from before, during and after your event.
          </p>
        </Reveal>

        {/* Outcome Rows — the playhead writes each word, like the home Text Build headline */}
        <ul ref={listRef} className="border-t border-border">
          {outcomes.map((o, i) => {
            const last = i === outcomes.length - 1;
            return (
              <li
                key={o.word}
                className="flex flex-col items-center gap-3 border-b border-border py-5 text-center md:items-start md:text-left lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:py-6"
              >
                <PlayheadReveal
                  lines={[{ text: o.word, className: last ? "text-primary" : "text-foreground" }]}
                  trigger={inView}
                  step={STEP}
                  startDelay={startDelays[i]}
                  className="type-outcome-word"
                />
                <Reveal
                  delay={startDelays[i] + 0.2}
                  y={12}
                  className="flex max-w-[400px] flex-col items-center gap-4 md:flex-row md:items-center lg:w-[400px] lg:shrink-0 lg:pb-4"
                >
                  <BrandIconTile icon={o.icon} size="sm" />
                  <p className="type-body-l text-trim text-muted-foreground">{o.copy}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
