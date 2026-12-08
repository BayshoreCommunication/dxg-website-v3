"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/**
 * Wraps the article body and draws a thin cyan bar along the top of the screen
 * that fills from the first line of the article to the last.
 */
export default function ReadingProgress({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.3", "end 0.7"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className={className}>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary shadow-glow"
      />
      {children}
    </div>
  );
}
