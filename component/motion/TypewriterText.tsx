"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type TypewriterLine = { text: string; className?: string };

type TypewriterTextProps = {
  lines: TypewriterLine[];
  /** ms per character */
  speed?: number;
  /** ms pause between lines */
  linePause?: number;
  /** ms before typing starts (once in view) */
  startDelay?: number;
  className?: string;
};

/**
 * Types each line out character by character with a caret that disappears when done.
 * - Space for the full text is reserved up front (untyped text is invisible),
 *   so nothing below shifts while typing.
 * - Screen readers get the full text immediately; the animated copy is aria-hidden.
 * - Users with reduced motion see the full text with no typing.
 */
export default function TypewriterText({
  lines,
  speed = 55,
  linePause = 350,
  startDelay = 300,
  className = "",
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const total = lines.reduce((n, l) => n + l.text.length, 0);
  const [typed, setTyped] = useState(0);
  const done = reduceMotion || typed >= total;

  useEffect(() => {
    if (!inView || reduceMotion || typed >= total) return;

    // Pause briefly at the start and at each line break.
    let boundary = 0;
    let atLineStart = typed === 0;
    for (const l of lines) {
      boundary += l.text.length;
      if (typed === boundary && typed < total) atLineStart = true;
    }
    const wait = typed === 0 ? startDelay : atLineStart ? linePause : speed;

    const id = window.setTimeout(() => setTyped((t) => t + 1), wait);
    return () => window.clearTimeout(id);
  }, [inView, reduceMotion, typed, total, lines, speed, linePause, startDelay]);

  const shown = reduceMotion ? total : typed;
  // Character index where each line starts / ends.
  const starts = lines.map((_, i) => lines.slice(0, i).reduce((n, l) => n + l.text.length, 0));

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{lines.map((l) => l.text).join(" ")}</span>

      <span aria-hidden="true" className="flex flex-col gap-[0.1em]">
        {lines.map((line, i) => {
          const start = starts[i];
          const end = start + line.text.length;
          const visible = Math.max(0, Math.min(line.text.length, shown - start));
          // Caret sits on the line currently being typed and disappears once typing is done.
          const isLast = i === lines.length - 1;
          const caretHere = !done && shown >= start && (shown < end || isLast);

          return (
            <span key={i} className={`block ${line.className ?? ""}`}>
              {line.text.slice(0, visible)}
              {caretHere && (
                // Zero-width anchor: the caret floats over the text and takes no space,
                // so line widths (and wrapping) are identical while typing and when done.
                <span className="relative inline-block w-0 align-baseline">
                  <span className="absolute bottom-[-0.06em] left-[0.04em] h-[0.8em] w-[0.06em] rounded-full bg-current" />
                </span>
              )}
              <span className="invisible">{line.text.slice(visible)}</span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
