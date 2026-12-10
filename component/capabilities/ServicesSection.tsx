import ServiceCard, { ServiceHelpCard } from "@/component/capabilities/ServiceCard";
import PlayheadReveal from "@/component/motion/PlayheadReveal";
import Reveal from "@/component/motion/Reveal";
import BrandIconTile from "@/component/ui/BrandIconTile";
import { processSteps, services } from "@/config/capabilities";

// Each pillar row: big solid-white heading and short copy, then its services.
const pillars = processSteps.map((step) => ({
  ...step,
  services: services.filter((s) => s.pillar === step.title),
}));

// Figma: Capabilities → "Services", rearranged per client: services grouped into
// rows: Shape, then Produce, then Support; the cyan help card closes the Support row.
export default function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="bg-background pt-8 pb-6 md:pt-10 md:pb-8 lg:pt-12 lg:pb-10">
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

        {/* Pillar Rows: one row per pillar, its name in front of its services (client comments
            on the Figma: Shape before row 1, Produce before row 2, Support before row 3) */}
        <div className="flex flex-col gap-10 md:gap-12 xl:gap-6">
          {pillars.map((pillar, row) => (
            <div
              key={pillar.title}
              className="grid gap-5 md:gap-6 xl:grid-cols-[280px_minmax(0,1fr)] xl:items-center xl:gap-8"
            >
              <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
                <div className="flex items-center gap-4">
                  {/* Josefin Sans letters sit ~0.12em above the line-box centre, and text-trim can't
                      reach PlayheadReveal's per-letter boxes: lift the tile by that much, in the
                      heading's em (type-display-h1 sets the font-size) */}
                  <Reveal y={12} className="type-display-h1 -translate-y-[0.12em]">
                    <BrandIconTile icon={pillar.icon} />
                  </Reveal>
                  {/* Solid white, like the "Clarity." outcome words (no outline) */}
                  <h3 className="type-display-h1 text-foreground">
                    <PlayheadReveal lines={[{ text: `${pillar.title}.` }]} startDelay={0.15} />
                  </h3>
                </div>
                <Reveal y={12}>
                  <p className="max-w-[360px] type-body-l text-muted-foreground">{pillar.copy}</p>
                </Reveal>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
                {pillar.services.map((s, i) => (
                  <li key={s.href}>
                    <Reveal delay={0.06 * i}>
                      <ServiceCard service={s} />
                    </Reveal>
                  </li>
                ))}
                {/* the last row has two services: the help card fills the third slot */}
                {row === pillars.length - 1 && (
                  <li>
                    <Reveal delay={0.06 * pillar.services.length}>
                      <ServiceHelpCard />
                    </Reveal>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
