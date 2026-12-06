"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { ease } from "@/lib/motion";

export type RevealLine = { text: string; className?: string };

type PlayheadRevealProps = {
  lines: RevealLine[];
  /** seconds between characters */
  step?: number;
  /** seconds of pause between lines */
  linePause?: number;
  /** seconds before the reveal starts (once in view) */
  startDelay?: number;
  /** external trigger (e.g. several reveals chained by a parent); defaults to own in-view */
  trigger?: boolean;
  className?: string;
};

type Keyframes = { x: number[]; y: number[]; opacity: number[]; times: number[]; duration: number; height: number };

/**
 * "Playhead" headline reveal — a glowing cyan scrub bar (like a video timeline playhead)
 * sweeps across each line; every character it passes resolves from blur, rises into place
 * and catches a brief cyan glow, as if lit by the bar.
 *
 * - Layout is final from the first paint (characters only animate opacity/transform/filter),
 *   so nothing around the headline moves.
 * - The playhead follows measured character positions, so it stays in sync when lines wrap.
 * - Screen readers get the plain text; reduced-motion users see the text without animation.
 */
export default function PlayheadReveal({
  lines,
  step = 0.045,
  linePause = 0.35,
  startDelay = 0.25,
  trigger,
  className = "",
}: PlayheadRevealProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [keyframes, setKeyframes] = useState<Keyframes | null>(null);

  // Per-character start times (seconds, relative to the reveal start).
  const delays = useMemo(() => {
    const out: number[][] = [];
    let t = 0;
    for (let li = 0; li < lines.length; li++) {
      if (li > 0) t += linePause;
      const row: number[] = [];
      for (const ch of Array.from(lines[li].text)) {
        row.push(t);
        t += ch === " " ? step * 0.6 : step;
      }
      out.push(row);
    }
    return out;
  }, [lines, step, linePause]);

  // Measure character boxes once laid out and build the playhead path.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduceMotion) return;

    const build = () => {
      const chars = Array.from(stage.querySelectorAll<HTMLElement>("[data-ch]"));
      if (!chars.length) return;
      const x: number[] = [];
      const y: number[] = [];
      const opacity: number[] = [];
      const times: number[] = [];
      const push = (px: number, py: number, o: number, t: number) => {
        const last = times[times.length - 1] ?? -1;
        x.push(px);
        y.push(py);
        opacity.push(o);
        times.push(Math.max(t, last + 0.001));
      };

      const height = chars[0].offsetHeight;
      let ci = 0;
      lines.forEach((line, li) => {
        const lineChars = chars.slice(ci, ci + Array.from(line.text).length);
        ci += lineChars.length;
        const first = lineChars[0];
        const tStart = delays[li][0];
        // appear at the left edge of the line
        push(first.offsetLeft, first.offsetTop, 0, Math.max(0, tStart - 0.08));
        push(first.offsetLeft, first.offsetTop, 1, tStart);
        lineChars.forEach((el, i) => {
          push(el.offsetLeft + el.offsetWidth, el.offsetTop, 1, delays[li][i] + step);
        });
        const last = lineChars[lineChars.length - 1];
        const tEnd = delays[li][lineChars.length - 1] + step;
        const isLastLine = li === lines.length - 1;
        // linger, then fade before moving on
        push(last.offsetLeft + last.offsetWidth, last.offsetTop, 1, tEnd + (isLastLine ? 0.35 : 0.12));
        push(last.offsetLeft + last.offsetWidth, last.offsetTop, 0, tEnd + (isLastLine ? 0.75 : 0.25));
      });

      const duration = times[times.length - 1];
      setKeyframes({ x, y, opacity, times: times.map((t) => t / duration), duration, height });
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [lines, delays, step, reduceMotion]);

  const play = (trigger ?? inView) && !reduceMotion;

  return (
    <span ref={rootRef} className={`block ${className}`}>
      <span className="sr-only">{lines.map((l) => l.text).join(" ")}</span>

      <span ref={stageRef} aria-hidden="true" className="relative flex flex-col gap-[0.1em]">
        {lines.map((line, li) => {
          const chars = Array.from(line.text);
          // group characters into words so lines still wrap between words on small screens
          const words: { ch: string; i: number }[][] = [[]];
          chars.forEach((ch, i) => {
            if (ch === " ") words.push([]);
            else words[words.length - 1].push({ ch, i });
          });
          return (
            <span key={li} className={`block ${line.className ?? ""}`}>
              {words.map((word, wi) => (
                <span key={wi}>
                  {wi > 0 && (
                    <span data-ch className="inline-block whitespace-pre">
                      {" "}
                    </span>
                  )}
                  <span className="inline-block whitespace-nowrap">
                    {word.map(({ ch, i }) => (
                      <motion.span
                        key={i}
                        data-ch
                        className="inline-block"
                        initial={reduceMotion ? false : { opacity: 0, y: "0.32em", filter: "blur(10px)" }}
                        animate={
                          play
                            ? {
                                opacity: 1,
                                y: "0em",
                                filter: "blur(0px)",
                                textShadow: ["0 0 28px rgba(31,188,234,0.95)", "0 0 0px rgba(31,188,234,0)"],
                                // drop the filter once settled so text renders perfectly crisp
                                transitionEnd: { filter: "none", textShadow: "none" },
                              }
                            : undefined
                        }
                        transition={{
                          delay: startDelay + delays[li][i],
                          duration: 0.75,
                          ease: ease.outExpo,
                          textShadow: { delay: startDelay + delays[li][i], duration: 1.1, ease: "easeOut" },
                        }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                </span>
              ))}
            </span>
          );
        })}

        {/* Playhead */}
        {play && keyframes && (
          <motion.span
            className="pointer-events-none absolute top-0 left-0 w-[3px] -translate-x-1/2 rounded-full bg-primary shadow-[0_0_18px_4px_rgba(31,188,234,0.65)]"
            style={{ height: keyframes.height }}
            initial={{ x: keyframes.x[0], y: keyframes.y[0], opacity: 0 }}
            animate={{ x: keyframes.x, y: keyframes.y, opacity: keyframes.opacity }}
            transition={{ duration: keyframes.duration, times: keyframes.times, ease: "linear", delay: startDelay }}
          />
        )}
      </span>
    </span>
  );
}
