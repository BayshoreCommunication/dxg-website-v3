"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Figma: Homepage Desktop 1440 — V3 → "Hero Section"
// 1440×900 video fill (+ two linear overlays), padding 144 sides / 48 bottom.
// Centre play control, "Tap for sound" bottom-left, "Scroll" cue bottom-right.
// Video exported from the Figma file (720p, the highest Figma stores).
export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // Autoplay muted (browsers allow that); respect reduced motion by staying on the poster.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduceMotion) return;
    v.play().catch(() => {
      /* autoplay blocked — user can press play */
    });
  }, [reduceMotion]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) void v.play();
  };

  const scrollNext = () => {
    const next = document.getElementById("text-build-heading")?.closest("section");
    next?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      aria-label="DXG showreel"
      data-hero
      className="relative isolate -mt-20 flex h-svh min-h-[560px] items-end overflow-hidden bg-background md:-mt-24 lg:max-h-[1000px]"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 size-full object-cover"
        src="/assets/video/hero.mp4"
        poster="/assets/video/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {/* Linear overlays: top for header legibility, bottom into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(8_13_18/0.75),transparent_22%,transparent_60%,rgb(8_13_18/0.95))]"
      />

      {/* Centre play / pause */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Pause video" : "Play video"}
        className={`absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/60 text-foreground backdrop-blur-md transition-[opacity,transform,background-color] duration-300 hover:scale-105 hover:bg-background/80 ${
          playing ? "opacity-0 hover:opacity-100 focus-visible:opacity-100" : "opacity-100"
        }`}
      >
        {playing ? (
          <svg viewBox="0 0 16 16" className="size-5" fill="currentColor" aria-hidden="true">
            <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
            <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="ml-0.5 size-5" fill="currentColor" aria-hidden="true">
            <path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5Z" />
          </svg>
        )}
      </button>

      {/* Bottom bar */}
      <div className="site-container flex items-center justify-between pb-8 md:pb-12">
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-background/50 px-4 type-label-caps text-foreground backdrop-blur-md transition-colors hover:border-outline-button"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 6v4h2.5l3.5 3V3L5 6H2.5Z" />
            {muted ? <path d="M11 6l3 3M14 6l-3 3" /> : <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.8a6 6 0 0 1 0 8.4" />}
          </svg>
          {/* Both labels share one grid cell so the pill keeps the wider label's width. */}
          <span className="grid text-left">
            <span className={`col-start-1 row-start-1 text-trim ${muted ? "" : "invisible"}`}>Tap for sound</span>
            <span className={`col-start-1 row-start-1 text-trim ${muted ? "invisible" : ""}`}>Sound on</span>
          </span>
        </button>

        <button
          type="button"
          onClick={scrollNext}
          className="group hidden items-center gap-3 type-label-caps text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
        >
          <span className="text-trim">Scroll</span>
          <span aria-hidden="true" className="flex h-8 w-5 justify-center rounded-full border border-outline-button pt-1.5">
            <span className="h-1.5 w-1 animate-bounce rounded-full bg-primary motion-reduce:animate-none" />
          </span>
        </button>
      </div>
    </section>
  );
}
