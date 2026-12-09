import Link from "next/link";
import { ArrowRight } from "@/component/insights/InsightCard";

/**
 * Page 1 lives at the listing's base path (/insights or /insights/category/{id}); the rest at
 * {base}/page/N. `#articles` lands on the grid, not the hero.
 */
export const insightsPageHref = (page: number, base = "/insights") =>
  `${page <= 1 ? base : `${base}/page/${page}`}#articles`;

/** 1 … 4 5 6 … 12: first, last, and the pages either side of the current one. */
function pageList(current: number, total: number): (number | "gap")[] {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  // Avoid a lone "…" standing in for a single page.
  if (current - 2 === 2) pages.add(2);
  if (current + 2 === total - 1) pages.add(total - 1);

  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ["gap" as const, p] : [p]));
}

const pill =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-full border type-button-s tabular-nums transition-colors duration-300";
const idle = "border-chip-border text-foreground hover:border-primary hover:text-primary";

function StepLink({
  page,
  disabled,
  dir,
  base,
}: {
  page: number;
  disabled: boolean;
  dir: "prev" | "next";
  base: string;
}) {
  const label = dir === "prev" ? "Previous" : "Next";
  const content = (
    <>
      {dir === "prev" && <ArrowRight className="size-4 rotate-180" />}
      <span className="sr-only sm:not-sr-only">{label}</span>
      {dir === "next" && <ArrowRight className="size-4" />}
    </>
  );
  const cls = `${pill} gap-2 px-4 sm:px-5`;

  return disabled ? (
    <span aria-disabled="true" className={`${cls} border-border text-muted-foreground/50`}>
      {content}
    </span>
  ) : (
    <Link href={insightsPageHref(page, base)} rel={dir} aria-label={`${label} page`} className={`${cls} ${idle}`}>
      {content}
    </Link>
  );
}

// Numbered pagination that mirrors the API's own pages (pill buttons, like the Work filter chips).
export default function InsightsPagination({
  current,
  total,
  base = "/insights",
}: {
  current: number;
  total: number;
  /** listing path for page 1: /insights or /insights/category/{id} */
  base?: string;
}) {
  if (total <= 1) return null;

  return (
    <nav aria-label="Article pages" className="flex items-center justify-center gap-2 sm:gap-3">
      <StepLink page={current - 1} disabled={current <= 1} dir="prev" base={base} />

      {/* Numbers (tablet and up) */}
      <ol className="hidden items-center gap-2 md:flex">
        {pageList(current, total).map((p, i) =>
          p === "gap" ? (
            <li key={`gap-${i}`} aria-hidden="true" className="w-6 text-center type-button-s text-muted-foreground">
              …
            </li>
          ) : (
            <li key={p}>
              {p === current ? (
                <span aria-current="page" className={`${pill} border-foreground bg-foreground px-3 text-background`}>
                  {p}
                </span>
              ) : (
                <Link href={insightsPageHref(p, base)} aria-label={`Page ${p}`} className={`${pill} px-3 ${idle}`}>
                  {p}
                </Link>
              )}
            </li>
          ),
        )}
      </ol>

      {/* Compact counter (mobile) */}
      <p className="px-2 type-button-s text-foreground tabular-nums md:hidden">
        Page {current} <span className="text-muted-foreground">of {total}</span>
      </p>

      <StepLink page={current + 1} disabled={current >= total} dir="next" base={base} />
    </nav>
  );
}
