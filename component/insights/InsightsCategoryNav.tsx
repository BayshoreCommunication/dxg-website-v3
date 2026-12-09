import Link from "next/link";
import { insightCategoryPath, type InsightCategoryId } from "@/lib/insights/shared";

const chipBase =
  "inline-flex h-[42px] shrink-0 items-center gap-2 rounded-full border px-[18px] type-button-s whitespace-nowrap transition-colors duration-300";
const activeChip = "border-foreground bg-foreground text-background";
const idleChip = "border-chip-border text-foreground hover:border-primary hover:text-primary";

// Category chips above the article grid (same pill style as the Work filter). Each chip is a
// link to its own listing page, so categories are shareable and indexable. Empty ones are hidden.
export default function InsightsCategoryNav({
  categories,
  total,
  active,
}: {
  categories: { id: InsightCategoryId; label: string; count: number }[];
  total: number;
  active?: InsightCategoryId;
}) {
  const chips = [
    { href: "/insights", label: "All", count: total, current: !active },
    ...categories
      .filter((c) => c.count > 0)
      .map((c) => ({ href: insightCategoryPath(c.id), label: c.label, count: c.count, current: c.id === active })),
  ];

  return (
    <nav aria-label="Article categories">
      {/* scrolls sideways on phones, wraps from tablet up */}
      <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
        {chips.map((chip) => (
          <li key={chip.href} className="shrink-0">
            <Link
              href={`${chip.href}#articles`}
              aria-current={chip.current ? "page" : undefined}
              className={`${chipBase} ${chip.current ? activeChip : idleChip}`}
            >
              {chip.label}
              <span className={`tabular-nums ${chip.current ? "text-background/60" : "text-muted-foreground"}`}>
                {chip.count}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
