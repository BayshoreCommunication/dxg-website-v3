"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Logo from "@/component/ui/Logo";
import { ease } from "@/lib/motion";
import MenuOverlay from "./MenuOverlay";

/**
 * top     – transparent over the hero
 * hidden  – tucked away while the hero video plays
 * docked  – solid bar, visible
 * away    – solid bar, tucked away (past the dock section while scrolling down)
 */
type Phase = "top" | "hidden" | "docked" | "away";

/** px of scroll before the header tucks away on a hero page */
const HIDE_AFTER = 20;
/** px of movement needed to count as a scroll direction change (ignores jitter) */
const DIRECTION_TOLERANCE = 6;

/** document-relative bottom edge of an element */
const bottomOf = (el: Element) => el.getBoundingClientRect().bottom + window.scrollY;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("top");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  // Close the menu on any route change (incl. browser back/forward).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const closeMenu = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }, []);

  // Hero pages:
  //  1. visible + transparent at the very top,
  //  2. tucks away once the visitor scrolls into the video,
  //  3. slides back in as a solid bar (Figma "Site Header V3 — Scrolled State") for the
  //     section marked [data-header-dock] ("Led by Producers."),
  //  4. after that section: hides while scrolling down, returns as soon as they scroll up.
  // Pages without a hero: solid after a few px, same hide-down / show-up behaviour.
  const updatePhase = useCallback((y: number) => {
    const delta = y - lastY.current;
    const direction = Math.abs(delta) < DIRECTION_TOLERANCE ? 0 : Math.sign(delta);
    if (direction !== 0) lastY.current = y;

    const headerH = headerRef.current?.offsetHeight ?? 0;
    const hero = document.querySelector("[data-hero]");
    const dock = document.querySelector("[data-header-dock]");

    const dockStart = hero ? bottomOf(hero) - headerH : 8;
    const dockEnd = dock ? bottomOf(dock) - headerH : dockStart;

    if (y <= (hero ? HIDE_AFTER : 8)) return setPhase("top");
    if (y < dockStart) return setPhase("hidden");
    if (y < dockEnd) return setPhase("docked");

    // past the dock section: smart header
    setPhase((prev) => {
      if (direction > 0) return "away";
      if (direction < 0) return "docked";
      return prev === "top" || prev === "hidden" ? "away" : prev;
    });
  }, []);

  useMotionValueEvent(scrollY, "change", updatePhase);

  // Correct state on load / route change (e.g. page restored mid-scroll).
  useEffect(() => {
    const id = requestAnimationFrame(() => updatePhase(window.scrollY));
    return () => cancelAnimationFrame(id);
  }, [pathname, updatePhase]);

  const hidden = (phase === "hidden" || phase === "away") && !open;
  const solid = phase === "docked" || phase === "away";

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={false}
        animate={hidden ? { y: "-100%", opacity: 0 } : { y: "0%", opacity: 1 }}
        transition={
          hidden
            ? { duration: 0.35, ease: ease.expo } // tuck away quickly
            : { duration: 0.6, ease: ease.outExpo } // settle back in softly
        }
        className={`sticky top-0 z-40 border-b ${
          solid ? "border-border bg-background" : "border-transparent bg-transparent"
        }`}
      >
        <div className="site-container flex h-20 items-center justify-between md:h-24">
          <Logo />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group inline-flex h-11 items-center gap-3 rounded-full bg-surface pl-5 pr-4 type-button-s text-foreground transition-colors hover:bg-surface-raised"
          >
            Menu
            <span aria-hidden="true" className="flex w-4 flex-col items-end gap-[5px]">
              <span className="h-[1.5px] w-4 rounded-full bg-current" />
              <span className="h-[1.5px] w-2.5 rounded-full bg-current transition-[width] duration-300 group-hover:w-4" />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && <MenuOverlay key="site-menu" pathname={pathname} onClose={closeMenu} />}
      </AnimatePresence>
    </>
  );
}
