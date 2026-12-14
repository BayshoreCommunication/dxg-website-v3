"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { methodology, type ProcessStepIcon } from "@/config/about";
import { duration, ease } from "@/lib/motion";

// 24px line icons drawn for the five stages: aim, design, plan, run the show, recap.
const icons: Record<ProcessStepIcon, React.ReactNode> = {
  target: (
    <>
      <circle cx="11" cy="13" r="8.5" />
      <circle cx="11" cy="13" r="4.75" />
      <circle cx="11" cy="13" r="1" />
      <path d="M11 13 19 5M16 5v3h3M18.5 2.5v3h3" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="4" r="1.75" />
      <path d="M12 2.25V1M11.2 5.6 6 21M12.8 5.6 18 21" />
      <path d="M5 14.5a11 11 0 0 0 14 0" />
    </>
  ),
  clipboard: (
    <>
      <path d="M8.5 4H6.75A2.25 2.25 0 0 0 4.5 6.25v13a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-13A2.25 2.25 0 0 0 17.25 4H15.5" />
      <rect x="8.5" y="2" width="7" height="4" rx="1" />
      <path d="m8 11.5 1.5 1.5 2.75-2.75M14.5 11.75h2M8 16.5 9.5 18l2.75-2.75M14.5 16.75h2" />
    </>
  ),
  headset: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 13.5h2.5a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM20 13.5h-2.5a1 1 0 0 0-1 1V18a1 1 0 0 0 1 1H19a1 1 0 0 0 1-1z" />
      <path d="M19.5 19v.25a2.75 2.75 0 0 1-2.75 2.75H14" />
      <rect x="10.5" y="21" width="3.5" height="2" rx="1" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 3.5v15a2 2 0 0 0 2 2h15" />
      <path d="m7.5 15 3.75-4.25 3 2.75 5.25-6M15.5 7.5h4v4" />
    </>
  ),
};

// Single cyan ring on a dark core. Alternate steps use the deeper blue, as in the mockup.
function StepRing({ icon, index }: { icon: ProcessStepIcon; index: number }) {
  const ring = index % 2 === 0 ? "border-primary" : "border-primary/40";
  return (
    <span
      className={`relative flex size-12 shrink-0 items-center justify-center rounded-full border-[3px] bg-background text-primary lg:size-16 lg:border-4 ${ring}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-[22px] lg:size-7"
      >
        {icons[icon]}
      </svg>
    </span>
  );
}

const STAGGER = 0.12;

export default function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const still = useReducedMotion() ?? false;
  const play = inView || still;
  const timing = (index: number, offset = 0) => ({
    duration: duration.base,
    ease: ease.outExpo,
    delay: index * STAGGER + offset,
  });
  const ringIn = (index: number) => ({
    initial: still ? false : { opacity: 0, scale: 0.75 },
    animate: play ? { opacity: 1, scale: 1 } : undefined,
    transition: timing(index),
  });

  return (
    <div ref={ref}>
      {/* lg+: rings in a row joined by a line, copy centred under each */}
      <ol aria-label="How we work" className="isolate hidden grid-cols-5 lg:grid">
        {methodology.map((step, index) => (
          <li key={step.title} className="relative flex min-w-0 flex-col items-center px-4 text-center">
            {index < methodology.length - 1 && (
              <motion.span
                aria-hidden="true"
                className="absolute top-8 left-1/2 -z-10 h-0.5 w-full origin-left -translate-y-1/2 bg-primary/30"
                initial={still ? false : { scaleX: 0 }}
                animate={play ? { scaleX: 1 } : undefined}
                transition={timing(index, 0.15)}
              />
            )}
            <motion.div {...ringIn(index)}>
              <StepRing icon={step.icon} index={index} />
            </motion.div>
            <motion.div
              className="mt-5 flex flex-col gap-3"
              initial={still ? false : { opacity: 0, y: 12 }}
              animate={play ? { opacity: 1, y: 0 } : undefined}
              transition={timing(index, 0.1)}
            >
              <h3 className="text-[1.3125rem] leading-[1.571] font-medium text-primary">{step.title}</h3>
              <p className="text-[0.9375rem] leading-[1.667] font-normal text-foreground/80">{step.copy}</p>
            </motion.div>
          </li>
        ))}
      </ol>

      {/* below lg: a vertical stepper, line runs ring centre to ring centre */}
      <ol aria-label="How we work" className="isolate flex flex-col gap-[21px] lg:hidden">
        {methodology.map((step, index) => (
          <li key={step.title} className="relative flex items-start gap-4">
            {index < methodology.length - 1 && (
              <motion.span
                aria-hidden="true"
                className="absolute top-6 -bottom-[45px] left-6 -z-10 w-0.5 origin-top -translate-x-1/2 bg-primary/30"
                initial={still ? false : { scaleY: 0 }}
                animate={play ? { scaleY: 1 } : undefined}
                transition={timing(index, 0.15)}
              />
            )}
            <motion.div {...ringIn(index)}>
              <StepRing icon={step.icon} index={index} />
            </motion.div>
            <motion.div
              className="flex min-w-0 flex-1 flex-col gap-[3px] pt-1.5"
              initial={still ? false : { opacity: 0, x: 12 }}
              animate={play ? { opacity: 1, x: 0 } : undefined}
              transition={timing(index, 0.08)}
            >
              <h3 className="text-[1.0625rem] leading-[1.59] font-medium text-primary">{step.title}</h3>
              <p className="text-[0.8125rem] leading-[1.615] font-normal text-foreground/80">{step.copy}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
