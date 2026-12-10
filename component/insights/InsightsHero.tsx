import Image from "next/image";
import Link from "next/link";
import PlayheadReveal from "@/component/motion/PlayheadReveal";
import Reveal from "@/component/motion/Reveal";
import heroImage from "@/public/assets/insights/insights-hero.jpg";

// Same structure as the Capabilities hero: stage photo (GMA "Imagine the Possible") under a
// black gradient behind the copy, blue glow, breadcrumb + eyebrow + 96px headline + intro.
export default function InsightsHero({ count }: { count: number }) {
  return (
    <section
      aria-labelledby="insights-heading"
      data-hero
      className="relative isolate -mt-20 flex min-h-[560px] items-center overflow-hidden bg-background pt-32 pb-8 md:-mt-24 md:min-h-[600px] md:pt-40 md:pb-10 lg:min-h-[640px]"
    >
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        placeholder="blur"
        quality={90}
        sizes="100vw"
        className="-z-20 object-cover object-[center_40%] opacity-80"
      />
      {/* Same overlay as the Contact hero on every page (client): solid black behind the copy (to 30%),
          easing out to 10% at the right edge. Mobile gets a flat wash. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/70 md:bg-transparent md:bg-[linear-gradient(90deg,#000_0%,#000_30%,rgb(0_0_0/0.65)_50%,rgb(0_0_0/0.25)_75%,rgb(0_0_0/0.1)_100%)]"
      />
      {/* Blue glow over the top right of the photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_34.7%_48.7%_at_70.8%_28.2%,rgb(0_131_213/0.3)_0%,rgb(31_188_234/0.06)_48%,transparent_70%)]"
      />
      {/* Contact hero recipe: light shade under the navbar, fade into the page at the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.3)_0%,transparent_25%,transparent_70%,var(--color-background))]"
      />

      <div className="site-container flex w-full flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
        <div className="flex flex-col items-center gap-6 md:items-start">
          {/* Breadcrumb */}
          <Reveal y={12}>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 type-label-caps text-muted-foreground">
                <li>
                  <Link href="/" className="transition-colors hover:text-foreground">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  Insights
                </li>
              </ol>
            </nav>
          </Reveal>

          <div className="flex flex-col items-center gap-6 md:items-start">
            <Reveal delay={0.05} y={12}>
              <p className="type-eyebrow text-primary">Insights: Blog</p>
            </Reveal>
            {/* Same playhead reveal as the home "Led by Producers." headline */}
            <h1 id="insights-heading" className="type-page-hero text-foreground">
              <PlayheadReveal
                lines={[{ text: "Practical Insights" }, { text: "for Planners.", className: "text-primary" }]}
                startDelay={0.2}
              />
            </h1>
          </div>

          <Reveal delay={0.5} className="max-w-[560px]">
            <p className="type-body-l text-muted-foreground">
              Tips, trends and strategies from our producers on planning, producing and getting more from your
              events.
            </p>
          </Reveal>
        </div>

        {/* Article count — echoes the outlined numerals used across the site */}
        {count > 0 && (
          <Reveal delay={0.6} className="hidden shrink-0 flex-col items-end gap-1 lg:flex">
            <span aria-hidden="true" className="type-outline-l text-transparent tabular-nums [-webkit-text-stroke:1.5px_rgb(255_255_255/0.55)]">
              {count}
            </span>
            <span className="type-label-caps text-foreground/80">
              <span className="sr-only">{count} </span>Articles published
            </span>
          </Reveal>
        )}
      </div>
    </section>
  );
}
