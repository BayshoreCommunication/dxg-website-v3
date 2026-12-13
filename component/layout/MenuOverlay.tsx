"use client";

import { motion, type Variants } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Logo from "@/component/ui/Logo";
import SocialIcon from "@/component/ui/SocialIcon";
import { ctaLinks, navLinks, socialLinks } from "@/config/site";
import { duration, ease } from "@/lib/motion";
import Button from "@/component/ui/Button";

type MenuOverlayProps = {
  pathname: string;
  onClose: () => void;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Panel wipes down on open, back up on close. Children inherit the variant labels.
const panel: Variants = {
  closed: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: duration.slow, ease: ease.expo, when: "afterChildren" },
  },
  open: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: duration.slow, ease: ease.expo, when: "beforeChildren", delayChildren: 0.05 },
  },
};

const list: Variants = {
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  open: { transition: { staggerChildren: 0.07 } },
};

const item: Variants = {
  closed: { y: "110%", transition: { duration: duration.fast, ease: ease.expo } },
  open: { y: "0%", transition: { duration: duration.slow, ease: ease.outExpo } },
};

const fade: Variants = {
  closed: { opacity: 0, y: 16, transition: { duration: duration.fast } },
  open: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.outExpo, delay: 0.35 } },
};

export default function MenuOverlay({ pathname, onClose }: MenuOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Mounted only while open: scroll lock, initial focus, Escape to close, focus trap.
  useEffect(() => {
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    root.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = "";
      root.style.paddingRight = "";
    };
  }, [onClose]);

  return (
    <motion.div
      ref={dialogRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      variants={panel}
      initial="closed"
      animate="open"
      exit="closed"
      className="fixed inset-0 z-50 flex flex-col bg-background"
    >
      {/* Top bar — mirrors the navbar so Menu/Close swap in place */}
      <div className="site-container flex h-20 shrink-0 items-center justify-between md:h-24">
        <Logo onClick={onClose} />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-controls="site-menu"
          className="inline-flex h-11 items-center gap-3 rounded-full bg-surface pl-5 pr-4 type-button-s text-foreground transition-colors hover:bg-surface-raised"
        >
          Close
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
      </div>

      <div className="site-container min-h-0 flex-1 overflow-y-auto pt-8 pb-10 md:pt-12 md:pb-16">
        {/* Nav + CTAs share one row: CTA block bottom-aligns with the last nav item */}
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
        {/* Primary navigation */}
        <nav aria-label="Primary">
          <motion.ol variants={list} className="group/list">
            {navLinks.map((link, i) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href} className="overflow-hidden">
                  <motion.div variants={item}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`group/link flex items-baseline gap-4 py-1 transition-colors duration-300 md:gap-6 ${
                        active ? "text-primary" : "text-foreground group-hover/list:text-foreground/30 hover:text-foreground!"
                      }`}
                    >
                      <span className="w-6 type-service-number tabular-nums text-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="type-menu-link transition-transform duration-500 ease-out-expo group-hover/link:translate-x-3 motion-reduce:transition-none">
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                </li>
              );
            })}
          </motion.ol>
        </nav>

        {/* Secondary: CTAs + socials */}
        <motion.div variants={fade} className="flex w-full flex-col gap-4 md:mb-3 md:max-w-xs">
          <p className="type-eyebrow text-primary">Start a project</p>

          <Button href={ctaLinks.contact} onClick={onClose} variant="primary" size="md" arrow>
            Contact
          </Button>

          <Button href={ctaLinks.producer} onClick={onClose} variant="outline" size="md">
            Start a Conversation
          </Button>

          <ul className="mt-4 flex items-center justify-center gap-5 md:justify-start">
            {socialLinks.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="block text-muted-foreground transition-colors hover:text-primary"
                >
                  <SocialIcon name={s.key} />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
