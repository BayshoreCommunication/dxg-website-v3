"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  to: number;
  /** seconds */
  duration?: number;
  delay?: number;
  className?: string;
};

const format = (n: number) => new Intl.NumberFormat("en-US").format(Math.round(n));

/**
 * Counts from 0 to `to` once it scrolls into view.
 * - Width is reserved with the final value (invisible) so nothing shifts while counting.
 * - Screen readers get the final value; the animated digits are aria-hidden.
 * - Reduced motion shows the final value immediately.
 */
export default function CountUp({ to, duration = 1.8, delay = 0, className = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setValue,
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to, duration, delay]);

  const shown = reduceMotion ? to : value;

  return (
    <span ref={ref} className={`inline-grid tabular-nums ${className}`}>
      <span className="sr-only">{format(to)}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {format(to)}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {format(shown)}
      </span>
    </span>
  );
}
