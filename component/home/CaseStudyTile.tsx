import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/config/case-studies";

type CaseStudyTileProps = {
  study: CaseStudy;
  /** tall tiles fill their row on md+; short tiles keep the Figma 692×376 ratio */
  variant: "tall" | "short";
};

// Figma component "Case Study Tile": radius 4, padding 32/28, image fill + bottom gradient,
// caption (Eyebrow + Case Title) left, 48px glass arrow right.
export default function CaseStudyTile({ study, variant }: CaseStudyTileProps) {
  const size = variant === "tall" ? "aspect-[692/760] md:aspect-auto md:h-full" : "aspect-[692/376]";

  return (
    <Link
      href={`/work/${study.slug}`}
      className={`group relative isolate block overflow-hidden rounded-sm bg-card ${size}`}
    >
      <Image
        src={study.image}
        alt={`${study.title} — event production by DXG`}
        fill
        placeholder="blur"
        quality={90}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="-z-10 object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-background/90 via-background/20 via-45% to-transparent"
      />

      {/* Tile Caption */}
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-7">
        <div className="flex flex-col gap-2">
          <p className="type-eyebrow text-primary">{study.eyebrow}</p>
          <h3 className="type-case-title text-foreground">{study.title}</h3>
        </div>

        {/* Tile Arrow */}
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-border text-foreground backdrop-blur-md transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
        >
          <svg
            viewBox="0 0 16 16"
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 11L11 5M6 5h5v5" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
