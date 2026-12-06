import ProcessSteps from "@/component/capabilities/ProcessSteps";
import ServiceCard, { ServiceHelpCard } from "@/component/capabilities/ServiceCard";
import Reveal from "@/component/motion/Reveal";
import { services } from "@/config/capabilities";

// Figma: Capabilities → "Services". Header (eyebrow + H2 left, note right),
// 3-column grid of 8 Service Cards + the cyan help card (gap 24), then the process row.
export default function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="bg-background py-12 md:py-16 lg:py-20">
      <div className="site-container flex flex-col gap-8 md:gap-10 lg:gap-12">
        {/* Services Header */}
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <Reveal className="flex flex-col items-center gap-6 md:items-start">
            <p className="type-eyebrow text-primary">Services</p>
            <h2 id="services-heading" className="max-w-140 type-section-h2 text-foreground">
              Eight ways we <span className="text-primary">support your event</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:max-w-[420px]">
            <p className="type-body-l text-muted-foreground">
              Grouped into three pillars: shape the idea, produce the show, support your team.
            </p>
          </Reveal>
        </div>

        {/* Service Grid */}
        <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.href}>
              <Reveal delay={0.06 * (i % 3)}>
                <ServiceCard service={s} />
              </Reveal>
            </li>
          ))}
          <li>
            <Reveal delay={0.12}>
              <ServiceHelpCard />
            </Reveal>
          </li>
        </ul>

        <ProcessSteps />
      </div>
    </section>
  );
}
