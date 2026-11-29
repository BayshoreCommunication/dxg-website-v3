"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

type MarqueeProps = {
  children: React.ReactNode;
  /** pixels per second */
  speed?: number;
  /** pause while hovered / focused */
  pauseOnHover?: boolean;
  className?: string;
  /** gap between items and between the two copies, in px */
  gap?: number;
};

/**
 * Infinite horizontal loop. Children are rendered twice; the track moves left
 * by exactly one copy's width and wraps, so the loop is seamless at any width.
 * Hover/focus eases the speed down to a stop instead of freezing abruptly.
 */
export default function Marquee({ children, speed = 40, pauseOnHover = true, className = "", gap = 24 }: MarqueeProps) {
  const copyRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const currentSpeed = useRef(speed);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !copyRef.current) return;
    const target = paused ? 0 : speed;
    // ease toward the target speed (~200ms)
    currentSpeed.current += (target - currentSpeed.current) * Math.min(1, delta / 200);
    const width = copyRef.current.offsetWidth;
    if (!width) return;
    let next = x.get() - (currentSpeed.current * delta) / 1000;
    if (next <= -width) next += width;
    x.set(next);
  });

  const handlers = pauseOnHover
    ? {
        onPointerEnter: () => setPaused(true),
        onPointerLeave: () => setPaused(false),
        onFocus: () => setPaused(true),
        onBlur: () => setPaused(false),
      }
    : {};

  return (
    <div className={`overflow-hidden ${className}`} {...handlers}>
      <motion.div className="flex w-max" style={{ x }}>
        <div ref={copyRef} className="flex shrink-0" style={{ gap, paddingRight: gap }}>
          {children}
        </div>
        <div aria-hidden="true" className="flex shrink-0" style={{ gap, paddingRight: gap }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
