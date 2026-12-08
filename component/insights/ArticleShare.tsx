"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import SocialIcon from "@/component/ui/SocialIcon";
import type { SocialKey } from "@/config/site";
import { duration, ease } from "@/lib/motion";

const iconButton =
  "flex size-10 items-center justify-center rounded-full border border-chip-border text-foreground transition-colors duration-300 hover:border-primary hover:text-primary";

export default function ArticleShare({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const networks: { key: SocialKey; label: string; href: string }[] = [
    { key: "linkedin", label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { key: "x", label: "Share on X", href: `https://x.com/intent/post?url=${u}&text=${t}` },
    { key: "facebook", label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="type-footer-heading text-muted-foreground">Share</p>
      <ul className="flex flex-wrap items-center gap-2">
        {networks.map((n) => (
          <li key={n.key}>
            <a href={n.href} target="_blank" rel="noopener noreferrer" aria-label={n.label} className={iconButton}>
              <SocialIcon name={n.key} />
            </a>
          </li>
        ))}
        <li className="relative">
          <button type="button" onClick={copy} aria-label="Copy link" className={iconButton}>
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {copied ? (
                <path d="m3.5 8.5 3 3 6-7" />
              ) : (
                <path d="M6.75 9.25a3 3 0 0 0 4.24 0l2-2a3 3 0 0 0-4.24-4.24l-.6.6M9.25 6.75a3 3 0 0 0-4.24 0l-2 2a3 3 0 0 0 4.24 4.24l.6-.6" />
              )}
            </svg>
          </button>
          <AnimatePresence>
            {copied && (
              <motion.span
                role="status"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: duration.fast, ease: ease.outExpo }}
                className="absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-full bg-foreground px-3 py-1 type-chip whitespace-nowrap text-background"
              >
                Link copied
              </motion.span>
            )}
          </AnimatePresence>
        </li>
      </ul>
    </div>
  );
}
