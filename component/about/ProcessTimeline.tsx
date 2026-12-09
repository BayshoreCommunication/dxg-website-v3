"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { successSteps, type ProcessStepIcon } from "@/config/about";
import { duration, ease } from "@/lib/motion";

// About → "How we work": the five-step DXG Successful Process™ timeline.
// Animation, once it scrolls into view: the steps build left to right (connector draws in, ring pops,
// tick grows, caption rises). After that a soft glow travels along the rings, step 01 to step 05, on a loop.

// 24px line icons, 1.6 stroke, same family as the service icons.
const icons: Record<ProcessStepIcon, React.ReactNode> = {
  trophy: (
    <>
      <path d="M8 4h8v5a4 4 0 01-8 0V4z" />
      <path d="M8 6H5.5a2.5 2.5 0 002.9 3.9M16 6h2.5a2.5 2.5 0 01-2.9 3.9" />
      <path d="M12 13v4M9 20.5h6M10 17h4l.5 3.5h-5z" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <path d="M8.5 18H15a3 3 0 000-6H9a3 3 0 010-6h6.5" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16.5" rx="2" />
      <rect x="9" y="3" width="6" height="3.5" rx="1" />
      <path d="M9 11h6M9 14.5h6M9 18h3" />
    </>
  ),
  handshake: (
    <>
      <path d="M11 17l2 2a1 1 0 103-3" />
      <path d="M14 14l2.5 2.5a1 1 0 103-3l-3.88-3.88a3 3 0 00-4.24 0l-.88.88a1 1 0 11-3-3l2.81-2.81a5.79 5.79 0 017.06-.87l.47.28a2 2 0 001.42.25L21 4" />
      <path d="M21 3l1 11h-2M3 3L2 14l6.5 6.5a1 1 0 103-3M3 4h8" />
    </>
  ),
  chart: (
    <>
      <path d="M4 4v16h16" />
      <path d="M8.5 16v-4M12.5 16V8M16.5 16v-6" />
    </>
  ),
};

function StepIcon({ name, className }: { name: ProcessStepIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {icons[name]}
    </svg>
  );
}

const STEP = 0.32; // stagger between steps (s)
const START = 0.25; // wait for the panel's own Reveal
const at = (i: number, offset = 0) => START + i * STEP + offset;

// Travelling glow: each ring lights up and zooms in a little in turn, then the wave starts again
// from step 01.
const PULSE = 0.9;
const pulseTiming = (i: number) => ({
  duration: PULSE,
  ease: "easeInOut" as const,
  delay: at(successSteps.length, 0.4) + i * (PULSE * 0.55),
  repeat: Infinity,
  repeatDelay: successSteps.length * PULSE * 0.55 - PULSE + 0.8,
});
const pulseGlow = (i: number) => ({ opacity: [0, 1, 0], scale: [1, 1.12, 1], transition: pulseTiming(i) });
const pulseZoom = (i: number) => ({ scale: [1, 1.08, 1], transition: pulseTiming(i) });

// Concentric ring: thin outer halo, thick cyan band, dark core with the icon. Alternate steps use a
// deeper band, like the two blues in the client's version.
function StepRing({
  icon,
  index,
  size,
  play,
  still,
}: {
  icon: ProcessStepIcon;
  index: number;
  size: "lg" | "sm";
  play: boolean;
  still: boolean;
}) {
  const band = index % 2 === 0 ? "border-primary" : "border-primary/55";
  const lg = size === "lg";
  return (
    // outer span: the looping zoom; inner span: the entrance pop (zooms just past full size, then settles)
    <motion.span
      className="relative flex shrink-0 rounded-full"
      animate={play && !still ? pulseZoom(index) : undefined}
    >
      <motion.span
        className={`relative flex shrink-0 items-center justify-center rounded-full border-2 border-primary/50 bg-background ${lg ? "size-[104px] shadow-[0_0_48px_-6px_rgb(31_188_234/0.45)]" : "size-14 shadow-[0_0_28px_-6px_rgb(31_188_234/0.45)]"}`}
        initial={still ? false : { opacity: 0, scale: 0.55 }}
        animate={play ? { opacity: 1, scale: [0.55, 1.1, 1] } : undefined}
        transition={{
          duration: duration.slow,
          ease: ease.outExpo,
          delay: at(index, 0.12),
          scale: { duration: duration.slow, times: [0, 0.55, 1], ease: "easeOut", delay: at(index, 0.12) },
        }}
      >
        {!still && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full border-2 border-primary shadow-[0_0_36px_rgb(31_188_234/0.65)]"
            initial={{ opacity: 0 }}
            animate={play ? pulseGlow(index) : undefined}
          />
        )}
        <motion.span
          className={`flex items-center justify-center rounded-full ${band} bg-card ${lg ? "size-[84px] border-[10px]" : "size-11 border-[5px]"}`}
          initial={still ? false : { rotate: -90 }}
          animate={play ? { rotate: 0 } : undefined}
          transition={{ duration: duration.slow, ease: ease.outExpo, delay: at(index, 0.12) }}
        >
          <StepIcon name={icon} className={`text-primary ${lg ? "size-6" : "size-4.5"}`} />
        </motion.span>
      </motion.span>
    </motion.span>
  );
}

const stepNumber = (i: number) => `Step ${String(i + 1).padStart(2, "0")}`;

export default function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const still = useReducedMotion() ?? false;
  const play = inView || still;
  const fade = (i: number, from: { x?: number; y?: number }, offset: number) => ({
    initial: still ? false : { opacity: 0, ...from },
    animate: play ? { opacity: 1, x: 0, y: 0 } : undefined,
    transition: { duration: duration.base, ease: ease.outExpo, delay: at(i, offset) },
  });

  return (
    <div ref={ref} className="w-full">
      {/* md+: rings in a row, captions alternating above and below */}
      <ol aria-label="DXG Successful Process" className="hidden w-full grid-cols-5 md:grid">
        {successSteps.map((s, i) => {
          const above = i % 2 === 0;
          const caption = (
            <motion.div
              className="flex w-36 flex-col items-center gap-1 text-center"
              {...fade(i, { y: above ? 12 : -12 }, 0.4)}
            >
              <p className="type-card-title-m text-primary">{stepNumber(i)}</p>
              <p className="type-body-s text-muted-foreground">{s.copy}</p>
            </motion.div>
          );
          const tick = (
            <motion.span
              aria-hidden="true"
              className={`flex items-center ${above ? "flex-col origin-bottom" : "flex-col-reverse origin-top"}`}
              initial={still ? false : { opacity: 0, scaleY: 0 }}
              animate={play ? { opacity: 1, scaleY: 1 } : undefined}
              transition={{ duration: duration.fast, ease: ease.outExpo, delay: at(i, 0.3) }}
            >
              <span className="size-2 rounded-full bg-primary" />
              <span className="h-4 w-px bg-primary/60" />
            </motion.span>
          );
          return (
            <li key={s.copy} className="flex flex-col items-center">
              <div className="flex h-28 items-end justify-center">{above && caption}</div>
              <div className="flex h-6 items-end">{above && tick}</div>
              <div className="relative flex w-full justify-center">
                {/* connector through the ring centres, drawn left to right */}
                <motion.span
                  aria-hidden="true"
                  className={`absolute top-1/2 -z-10 h-0.5 origin-left -translate-y-1/2 bg-primary/35 ${i === 0 ? "left-1/2" : "left-0"} ${i === successSteps.length - 1 ? "right-1/2" : "right-0"}`}
                  initial={still ? false : { scaleX: 0 }}
                  animate={play ? { scaleX: 1 } : undefined}
                  transition={{ duration: STEP * 1.6, ease: "linear", delay: at(i) }}
                />
                <StepRing icon={s.icon} index={i} size="lg" play={play} still={still} />
              </div>
              <div className="flex h-6 items-start">{!above && tick}</div>
              <div className="flex h-28 items-start justify-center">{!above && caption}</div>
            </li>
          );
        })}
      </ol>

      {/* mobile: a vertical stepper, built top to bottom */}
      <ol aria-label="DXG Successful Process" className="relative isolate flex w-full flex-col gap-6 md:hidden">
        <motion.span
          aria-hidden="true"
          className="absolute top-7 bottom-7 left-7 -z-10 w-0.5 origin-top bg-primary/35"
          initial={still ? false : { scaleY: 0 }}
          animate={play ? { scaleY: 1 } : undefined}
          transition={{ duration: STEP * successSteps.length, ease: "linear", delay: at(0) }}
        />
        {successSteps.map((s, i) => (
          <li key={s.copy} className="flex items-center gap-4">
            <StepRing icon={s.icon} index={i} size="sm" play={play} still={still} />
            <motion.div className="flex flex-col gap-0.5" {...fade(i, { x: 16 }, 0.3)}>
              <p className="type-card-title-m text-primary">{stepNumber(i)}</p>
              <p className="type-body-s text-muted-foreground">{s.copy}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
