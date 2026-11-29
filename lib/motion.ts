import type { Transition } from "motion/react";

// Shared easing curves — keep every animation on the site on the same rhythm.
export const ease = {
  expo: [0.76, 0, 0.24, 1],
  outExpo: [0.16, 1, 0.3, 1],
} as const satisfies Record<string, Transition["ease"]>;

export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 0.8,
};
