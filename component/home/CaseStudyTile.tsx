import Image from "next/image";
import type { CaseStudy } from "@/config/case-studies";

type CaseStudyTileProps = {
  study: CaseStudy;
  /** tall tiles fill their row on md+; short tiles keep the Figma 692×376 ratio */
  variant: "tall" | "short";
};

// Figma component "Case Study Tile": radius 4, padding 32/28, image fill + bottom gradient,
// caption (Eyebrow + Case Title). Not a link while the case-study detail pages are not built.
export default function CaseStudyTile({ study, variant }: CaseStudyTileProps) {
  const size = variant === "tall" ? "aspect-[692/760] md:aspect-auto md:h-full" : "aspect-[692/376]";

  return (
    <article className={`relative isolate block overflow-hidden rounded-sm bg-card ${size}`}>
      <Image
        src={study.image}
        alt={`${study.title}, event production by DXG`}
        fill
        placeholder="blur"
        quality={90}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="-z-10 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-background/90 via-background/20 via-45% to-transparent"
      />

      {/* Tile Caption */}
      <div className="absolute inset-x-5 bottom-5 flex items-end sm:inset-x-8 sm:bottom-7">
        <div className="flex flex-col gap-2">
          <p className="type-eyebrow text-primary">{study.eyebrow}</p>
          <h3 className="type-case-title text-foreground">{study.title}</h3>
        </div>
      </div>
    </article>
  );
}
