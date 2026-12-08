"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { TocItem } from "@/lib/insights/html";
import { duration, ease } from "@/lib/motion";

// "On this page": the article's H2s, with the section being read highlighted.
export default function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLOListElement>(null);

  // A long list scrolls inside the sidebar: keep the highlighted entry visible.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[aria-current="location"]`)?.closest("li");
    if (!list || !item || list.scrollHeight <= list.clientHeight) return;
    const top = item.offsetTop; // the <ol> is the items' offset parent
    if (top < list.scrollTop || top + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTo({ top: top - list.clientHeight / 3, behavior: "smooth" });
    }
  }, [active]);

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    // The active section is the last heading that has scrolled past the top third of the screen.
    const update = () => {
      const line = window.innerHeight * 0.33;
      let current = headings[0].id;
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-labelledby="toc-heading" className="flex min-h-0 flex-col gap-4">
      <p id="toc-heading" className="type-footer-heading text-muted-foreground">
        On this page
      </p>
      <ol
        ref={listRef}
        className="relative flex min-h-0 flex-col overflow-y-auto overscroll-contain border-l border-border [scrollbar-width:thin]"
      >
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="relative">
              {isActive && (
                <motion.span
                  layoutId="toc-indicator"
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-full w-0.5 rounded-full bg-primary"
                  transition={{ duration: duration.fast, ease: ease.outExpo }}
                />
              )}
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`block py-2 pl-4 type-body-s transition-colors duration-300 ${
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="line-clamp-2">{item.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
