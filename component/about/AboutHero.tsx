import Image from "next/image";
import Link from "next/link";
import PlayheadReveal from "@/component/motion/PlayheadReveal";
import Reveal from "@/component/motion/Reveal";
import Button from "@/component/ui/Button";
import { ctaLinks } from "@/config/site";
import heroImage from "@/public/assets/about/about-hero.jpg";

// Figma: About → Hero. Ballroom photo, darkened from the left so the copy reads,
// breadcrumb + eyebrow + 96px headline + body + two buttons, left aligned to the container.
export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-heading"
      data-hero
      className="relative isolate -mt-20 flex min-h-[600px] items-center overflow-hidden bg-background pt-32 pb-16 md:-mt-24 md:min-h-[680px] md:pt-40 md:pb-20 lg:min-h-[781px]"
    >
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        placeholder="blur"
        quality={90}
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      {/* Figma: black wash from the left. Dark only behind the copy; the right half of the
          photo stays clear (client update — no haze over the image). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/70 md:bg-transparent md:bg-[linear-gradient(90deg,rgb(0_0_0/0.92)_0%,rgb(0_0_0/0.85)_30%,rgb(0_0_0/0.45)_45%,transparent_62%)]"
      />
      {/* navbar legibility on top + fade into the page at the very bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(8_13_18/0.5),transparent_18%,transparent_85%,var(--color-background))]"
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
                About
              </li>
            </ol>
          </nav>
        </Reveal>

        <div className="flex flex-col items-center gap-6 md:items-start">
          <Reveal delay={0.05} y={12}>
            <p className="type-eyebrow text-primary">Why planners choose DXG</p>
          </Reveal>
          {/* Same playhead reveal as the home "Led by Producers." headline */}
          <h1 id="about-heading" className="type-page-hero text-foreground">
            <PlayheadReveal
              lines={[{ text: "The DXG" }, { text: "Difference.", className: "text-primary" }]}
              startDelay={0.2}
            />
          </h1>
        </div>

        <Reveal delay={0.5} className="max-w-[540px]">
          <p className="type-body-l text-muted-foreground">
            DXG is an audiovisual production agency led by producers. We look at your event the way you do, as a
            program with goals, an audience, and a message, and we work as an extension of your team from planning
            through the post-event debrief.
          </p>
        </Reveal>

        <Reveal delay={0.6} className="flex flex-col gap-4 pt-2 sm:flex-row">
          <Button href={ctaLinks.producer} variant="primary" size="lg" arrow className="px-8">
            Let&apos;s Have a Conversation
          </Button>
          <Button href="/work" variant="outline" size="lg" className="px-8">
            See Our Work
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
