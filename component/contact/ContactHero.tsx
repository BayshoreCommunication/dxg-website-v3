import Image from "next/image";
import Link from "next/link";
import PlayheadReveal from "@/component/motion/PlayheadReveal";
import Reveal from "@/component/motion/Reveal";
import Button from "@/component/ui/Button";
import heroImage from "@/public/assets/contact/contact-hero.jpg";

// Same recipe as the About / Capabilities heroes: event photo (SEPC Nashville, production
// console in front of the stage) darkened from the left, breadcrumb + eyebrow + headline + intro + buttons.
export default function ContactHero() {
  return (
    <section
      aria-labelledby="contact-heading"
      data-hero
      className="relative isolate -mt-20 flex min-h-[560px] items-center overflow-hidden bg-background pt-32 pb-10 md:-mt-24 md:min-h-[600px] md:pt-40 md:pb-12 lg:min-h-[640px]"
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
      {/* Solid black behind the copy, fading out to the right. Mobile gets a flat wash. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/70 md:bg-transparent md:bg-[linear-gradient(90deg,#000_0%,#000_30%,rgb(0_0_0/0.65)_50%,rgb(0_0_0/0.25)_75%,rgb(0_0_0/0.1)_100%)]"
      />
      {/* Fade into the page */}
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
                Contact
              </li>
            </ol>
          </nav>
        </Reveal>

        <div className="flex flex-col items-center gap-6 md:items-start">
          <Reveal delay={0.05} y={12}>
            <p className="type-eyebrow text-primary">Contact us</p>
          </Reveal>
          <h1 id="contact-heading" className="type-page-hero text-foreground">
            <PlayheadReveal
              lines={[{ text: "Let’s Have a" }, { text: "Conversation.", className: "text-primary" }]}
              startDelay={0.2}
            />
          </h1>
        </div>

        <Reveal delay={0.5} className="max-w-[540px]">
          <p className="type-body-l text-muted-foreground">
            Tell us what your next event needs to accomplish. This isn&apos;t a sales call. It&apos;s a working session
            about your event, with the people who will produce it.
          </p>
        </Reveal>

        <Reveal delay={0.6} className="flex flex-col gap-4 pt-2 sm:flex-row">
          <Button href="#message" variant="primary" size="lg" arrow className="px-8">
            Send a Message
          </Button>
          <Button href="#book" variant="outline" size="lg" className="px-8">
            Book a Call
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
