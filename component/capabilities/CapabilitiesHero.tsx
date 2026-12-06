import Image from "next/image";
import Link from "next/link";
import Reveal from "@/component/motion/Reveal";
import Button from "@/component/ui/Button";
import { ctaLinks } from "@/config/site";
import heroImage from "@/public/assets/capabilities/capabilities-hero.jpg";

// Figma: Capabilities → Hero (1440×781). Photo fill under an 85% black overlay,
// breadcrumb + eyebrow + 80px headline + body + primary button, left aligned to the container.
export default function CapabilitiesHero() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      data-hero
      className="relative isolate -mt-20 flex min-h-[560px] items-center overflow-hidden bg-background pt-32 pb-8 md:-mt-24 md:min-h-[620px] md:pt-40 md:pb-10 lg:min-h-[700px]"
    >
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        placeholder="blur"
        quality={90}
        sizes="100vw"
        className="-z-20 object-cover object-[center_72%] opacity-70"
      />
      {/* Figma "Rectangle 2": solid black behind the copy (to 42%), fading out by 96%, with the
          same black-to-transparent-white haze as the About hero. Mobile gets a flat wash. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/70 md:bg-transparent md:bg-[linear-gradient(90deg,#000_0%,#000_42%,rgb(85_85_85/0.667)_60%,rgb(170_170_170/0.333)_78%,rgb(255_255_255/0)_96%)]"
      />
      {/* Figma "Gradient": blue radial glow over the top right of the photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_34.7%_48.7%_at_70.8%_28.2%,rgb(0_131_213/0.3)_0%,rgb(31_188_234/0.06)_48%,transparent_70%)]"
      />
      {/* soft edge into the Services section */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_88%,var(--color-background))]"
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
                Capabilities
              </li>
            </ol>
          </nav>
        </Reveal>

        <Reveal delay={0.05} className="flex flex-col items-center gap-6 md:items-start">
          <p className="type-eyebrow text-primary">What we do</p>
          <h1 id="capabilities-heading" className="type-page-hero text-foreground">
            The Areas We
            <br />
            <span className="text-primary">Support Planners.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.12} className="max-w-[560px]">
          <p className="type-body-xl text-muted-foreground">
            We shape, produce and support your event, so you have clarity, control and confidence.
          </p>
        </Reveal>

        <Reveal delay={0.18} className="pt-2">
          <Button href={ctaLinks.producer} variant="primary" size="lg" arrow className="px-8">
            Let&apos;s Have a Conversation
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
