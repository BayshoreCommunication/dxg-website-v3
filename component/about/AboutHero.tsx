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
      className="relative isolate -mt-20 flex min-h-[600px] items-center overflow-hidden bg-background pt-32 pb-10 md:-mt-24 md:min-h-[680px] md:pt-40 md:pb-8 lg:min-h-[781px]"
    >
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        placeholder="blur"
        quality={90}
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Same overlay as the Contact hero on every page (client): solid black behind the copy (to 30%),
          easing out to 10% at the right edge. Mobile gets a flat wash. The photo stays at full brightness:
          this ballroom is already dark blue, so dimming it made it too black. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/70 md:bg-transparent md:bg-[linear-gradient(90deg,#000_0%,#000_30%,rgb(0_0_0/0.65)_50%,rgb(0_0_0/0.25)_75%,rgb(0_0_0/0.1)_100%)]"
      />
      {/* Contact hero recipe: light shade under the navbar, fade into the page at the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.3)_0%,transparent_25%,transparent_70%,var(--color-background))]"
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
