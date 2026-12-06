import Link from "next/link";
import PlayheadReveal from "@/component/motion/PlayheadReveal";
import Reveal from "@/component/motion/Reveal";

// Figma: Work → Page Hero (1440×680, padding 176/96, gap 28). No photo: dark background
// with an ambient cyan glow top right, breadcrumb + eyebrow + 96px headline + intro.
export default function WorkHero() {
  return (
    <section
      aria-labelledby="work-heading"
      data-hero
      className="relative isolate -mt-20 overflow-hidden bg-background pt-32 pb-8 md:-mt-24 md:pt-40 md:pb-12 lg:pt-44"
    >
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_70%_at_80%_20%,rgb(31_188_234/0.14),transparent_70%),radial-gradient(ellipse_40%_50%_at_0%_100%,rgb(0_131_213/0.06),transparent_70%)]"
      />

      <div className="site-container flex flex-col items-center gap-6 text-center md:items-start md:text-left">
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
                Work
              </li>
            </ol>
          </nav>
        </Reveal>

        <div className="flex flex-col items-center gap-6 md:items-start">
          <Reveal delay={0.05} y={12}>
            <p className="type-eyebrow text-primary">Our work</p>
          </Reveal>
          {/* Same playhead reveal as the home "Led by Producers." headline */}
          <h1 id="work-heading" className="type-page-hero text-foreground">
            <PlayheadReveal
              lines={[{ text: "Experiences" }, { text: "We've Created.", className: "text-primary" }]}
              startDelay={0.2}
            />
          </h1>
        </div>

        <Reveal delay={0.5} className="max-w-[540px]">
          <p className="type-body-l text-muted-foreground">
            A look at the general sessions, breakouts and conferences we&apos;ve planned and produced for associations,
            corporations and non-profits.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
