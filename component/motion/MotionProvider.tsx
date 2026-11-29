"use client";

import { MotionConfig } from "motion/react";

// reducedMotion="user": transform/layout animations are skipped for users
// who ask their OS for reduced motion; opacity/colour still animate.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
