import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/component/insights/InsightCard";
import { podcast } from "@/config/insights";

// Same shell as the blog InsightCard so the three home cards line up: cover at the CMS ratio,
// then eyebrow, title, copy and a footer action. The podcast hasn't launched yet.
export default function PodcastComingSoonCard() {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-card transition-colors duration-300 hover:border-primary-border-hover">
      <div className="relative isolate flex aspect-[750/383] items-center justify-center overflow-hidden bg-surface">
        <Image
          src={podcast.cover}
          alt=""
          fill
          placeholder="blur"
          quality={90}
          sizes="(min-width: 1920px) 460px, (min-width: 1280px) 384px, (min-width: 1024px) 310px, (min-width: 768px) 50vw, 100vw"
          className="-z-20 object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/70" />
        <span className="flex items-center gap-2 rounded-full border border-primary/50 bg-background/70 px-4 py-2 type-label-caps font-semibold text-foreground backdrop-blur-sm">
          <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
          Coming soon
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="flex items-center gap-2 type-eyebrow text-primary">
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="size-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <rect x="5.5" y="1.5" width="5" height="8" rx="2.5" />
            <path d="M3 7.5a5 5 0 0 0 10 0M8 12.5v2" />
          </svg>
          Podcast
        </p>
        <h3 className="type-card-title-l text-foreground transition-colors duration-300 group-hover:text-primary">
          <Link href={podcast.subscribeHref} className="after:absolute after:inset-0 after:content-['']">
            The DXG podcast is coming soon.
          </Link>
        </h3>
        <p className="type-body-s text-muted-foreground">
          Conversations with planners and producers about what makes an event work. Subscribe to hear the first
          episode when it drops.
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5">
          <span className="type-button-s text-foreground">Subscribe</span>
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-chip-border text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
          >
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
