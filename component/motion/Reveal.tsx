"use client";

import { motion } from "motion/react";
import { duration, ease } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Distance (px) the element travels up while fading in. */
  y?: number;
};

/** Fades + lifts its children in once they scroll into view. */
export default function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: duration.slow, ease: ease.outExpo, delay }}
    >
      {children}
    </motion.div>
  );
}
