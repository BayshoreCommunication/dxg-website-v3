import Image from "next/image";
import Link from "next/link";
import { insightEyebrow, insightHref, type Insight } from "@/config/insights";

const ArrowRight = ({ className = "size-4" }: { className?: string }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const CardLink = ({ label }: { label: string }) => (
  <span className="inline-flex items-center gap-2 type-button-s text-foreground">
    {label}
    <ArrowRight className="size-4 text-primary transition-transform duration-300 group-hover:translate-x-1" />
  </span>
);

// Figma "Insight Card" — Featured: 752×480, radius 20, padding 40, image + bottom gradient.
export function FeaturedInsightCard({ insight }: { insight: Insight }) {
  return (
    <Link
      href={insightHref(insight)}
      className="group relative isolate flex min-h-[420px] flex-col justify-end gap-4 overflow-hidden rounded-card bg-card p-6 sm:p-10 lg:min-h-[480px]"
    >
      {insight.image && (
        <Image
          src={insight.image}
          alt=""
          fill
          placeholder="blur"
          quality={90}
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="-z-10 object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/60 via-45% to-transparent" />

      <p className="flex flex-wrap items-baseline gap-3">
        <span className="type-eyebrow text-primary">{insightEyebrow(insight)}</span>
        <span className="type-caption text-muted-foreground">{insight.duration}</span>
      </p>
      <h3 className="max-w-[560px] type-case-title text-foreground">{insight.title}</h3>
      <p className="max-w-[560px] type-body-m text-muted-foreground">{insight.summary}</p>
      <CardLink label="Read article" />
    </Link>
  );
}

// Fixed waveform shape (deterministic so server and client render the same).
const WAVE = [6, 12, 18, 10, 22, 14, 8, 20, 16, 24, 12, 18, 9, 15, 21, 11, 17, 7, 13, 19, 10, 16, 8, 14, 20, 12];
const PLAYED = 9;

// Figma "Insight Card" — Podcast: 376×480, card fill, border, radius 20, padding 16/24.
export function PodcastInsightCard({ insight }: { insight: Insight }) {
  return (
    <article className="group relative flex min-h-[420px] flex-col justify-between gap-6 overflow-hidden rounded-card border border-border bg-card p-4 pb-6 lg:min-h-[480px]">
      {/* Episode Cover */}
      <div className="relative h-64 overflow-hidden rounded-xl">
        {insight.image && (
          <Image
            src={insight.image}
            alt=""
            fill
            placeholder="blur"
          quality={90}
            sizes="(min-width: 1024px) 344px, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
          />
        )}
        {insight.episode && (
          <span className="absolute bottom-4 left-4 rounded-full bg-background/80 px-3 py-1 type-label-caps text-foreground backdrop-blur-sm">
            {insight.episode}
          </span>
        )}
      </div>

      {/* Podcast Meta */}
      <div className="flex flex-col gap-3 px-2">
        <p className="flex items-center gap-2 type-eyebrow text-primary">
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <rect x="5.5" y="1.5" width="5" height="8" rx="2.5" />
            <path d="M3 7.5a5 5 0 0 0 10 0M8 12.5v2" />
          </svg>
          Podcast
        </p>
        <h3 className="type-card-title-l text-foreground">
          <Link href={insightHref(insight)} className="after:absolute after:inset-0 hover:text-primary">
            {insight.title}
          </Link>
        </h3>
      </div>

      {/* Player */}
      <div className="flex items-center gap-3.5 px-2">
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow transition-transform duration-300 group-hover:scale-105"
        >
          <svg viewBox="0 0 16 16" className="ml-0.5 size-4" fill="currentColor">
            <path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5Z" />
          </svg>
        </span>
        <span aria-hidden="true" className="flex h-6 flex-1 items-center gap-[3px] overflow-hidden">
          {WAVE.map((h, i) => (
            <span
              key={i}
              className={`w-[3px] shrink-0 rounded-full ${i < PLAYED ? "bg-primary" : "bg-border"}`}
              style={{ height: h }}
            />
          ))}
        </span>
        <span className="shrink-0 type-caption text-muted-foreground">{insight.duration}</span>
      </div>
    </article>
  );
}

// Latest row — text-only item.
export function TextInsightCard({ insight }: { insight: Insight }) {
  return (
    <Link href={insightHref(insight)} className="group flex h-full min-h-60 flex-col border-t border-border pt-6">
      <p className="type-eyebrow text-primary">{insightEyebrow(insight)}</p>
      <h3 className="mt-5 type-card-title-l text-foreground transition-colors group-hover:text-primary">{insight.title}</h3>
      <p className="mt-3 type-body-s text-muted-foreground">{insight.summary}</p>
      <span className="mt-auto pt-6">
        <CardLink label={insight.type === "podcast" ? "Listen now" : "Read article"} />
      </span>
    </Link>
  );
}
