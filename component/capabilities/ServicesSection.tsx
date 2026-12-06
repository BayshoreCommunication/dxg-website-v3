import ServiceCard from "@/component/capabilities/ServiceCard";
import ServiceIcon from "@/component/capabilities/ServiceIcon";
import PlayheadReveal from "@/component/motion/PlayheadReveal";
import Reveal from "@/component/motion/Reveal";
import Button from "@/component/ui/Button";
import { processSteps, services } from "@/config/capabilities";
import { ctaLinks } from "@/config/site";

// Each pillar column: big solid-white heading, short copy, then its services.
const pillars = processSteps.map((step) => ({
  ...step,
  services: services.filter((s) => s.pillar === step.title),
}));

// Figma: Capabilities → "Services", rearranged per client: services grouped into
// Shape (left), Produce (middle) and Support (right), with a call to action underneath
// in place of the cyan help card.
export default function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="bg-background pt-8 pb-12 md:pt-10 md:pb-16 lg:pt-12 lg:pb-20">
      <div className="site-container flex flex-col gap-8 md:gap-10 lg:gap-12">
        {/* Services Header */}
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <Reveal className="flex flex-col items-center gap-6 md:items-start">
            <p className="type-eyebrow text-primary">Services</p>
            <h2 id="services-heading" className="max-w-140 type-section-h2 text-foreground">
              Eight ways we <span className="text-primary">support your event</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:max-w-105">
            <p className="type-body-xl text-muted-foreground">
              Grouped into three pillars: shape the idea, produce the show, support your team.
            </p>
          </Reveal>
        </div>

        {/* Pillar Columns */}
        <div className="grid gap-10 md:grid-cols-3 md:gap-5 lg:gap-6">
          {pillars.map((pillar, col) => (
            <div key={pillar.title} className="flex flex-col gap-5 md:gap-6">
              <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
                {/* Solid white, like the "Clarity." outcome words (no outline) */}
                <h3 className="type-display-h1 text-foreground">
                  <PlayheadReveal lines={[{ text: `${pillar.title}.` }]} startDelay={0.15 + 0.3 * col} />
                </h3>
                <Reveal delay={0.1 * col} y={12}>
                  <p className="max-w-[360px] type-body-l text-muted-foreground md:min-h-[3lh] lg:min-h-[2lh]">{pillar.copy}</p>
                </Reveal>
              </div>

              <ul className="flex flex-col gap-4 md:gap-5">
                {pillar.services.map((s, i) => (
                  <li key={s.href}>
                    <Reveal delay={0.06 * col + 0.06 * i}>
                      <ServiceCard service={s} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Services CTA — replaces the cyan help card */}
        <Reveal>
          <div className="flex flex-col items-center gap-6 rounded-card border border-primary/40 bg-card bg-[linear-gradient(100deg,transparent_30%,rgb(0_131_213/0.3))] px-6 py-8 text-center md:flex-row md:justify-between md:px-10 md:text-left lg:px-12">
            <div className="flex flex-col items-center gap-4 md:flex-row md:gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-primary/10 text-primary">
                <ServiceIcon name="message" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="type-pillar-title text-foreground">Not sure which you need?</p>
                <p className="type-body-l text-muted-foreground">
                  Tell us about your event and we&apos;ll point you to the right mix of services.
                </p>
              </div>
            </div>
            <Button href={ctaLinks.producer} variant="primary" size="lg" arrow className="shrink-0 px-8">
              Let&apos;s Have a Conversation
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
