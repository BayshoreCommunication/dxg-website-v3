import Reveal from "@/component/motion/Reveal";
import ProcessTimeline from "@/component/about/ProcessTimeline";
import { methodology } from "@/config/about";

// About → "How we work", added per client under the hero (it replaces the old "How We Show Up").
// Concept from the client's current site: a five-ring "DXG Successful Process™" timeline on the left,
// the methodology it runs on to the right. Restyled in this site's tokens: dark card panel, cyan rings,
// Josefin type scale.

export default function HowWeWorkSection() {
  return (
    <section aria-labelledby="how-we-work-heading" className="bg-background pb-12 md:pb-16 lg:pb-20">
      <div className="site-container flex flex-col gap-8 md:gap-10 lg:gap-12">
        {/* How We Work Header */}
        <Reveal className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
          <p className="type-eyebrow text-primary">Our process</p>
          <h2 id="how-we-work-heading" className="type-section-h2 text-foreground">
            How We <span className="text-primary">Work</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid overflow-hidden rounded-feature border border-border lg:grid-cols-[1.05fr_1fr]">
            {/* Process Timeline */}
            <div className="relative isolate flex items-center bg-card p-6 md:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_30%_50%,rgb(31_188_234/0.16),transparent_70%)]"
              />

              <ProcessTimeline />
            </div>

            {/* Methodology */}
            <div className="flex flex-col gap-8 border-t border-border bg-background/60 p-6 md:p-10 lg:border-t-0 lg:border-l lg:p-12">
              <div className="flex flex-col gap-4">
                <p className="type-eyebrow text-muted-foreground">DXG Successful Process™ Methodology</p>
                <h3 className="type-statement text-foreground">
                  We bring structure, clarity, and <span className="text-primary">consistency to every event.</span>
                </h3>
              </div>
              <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {methodology.map((m) => (
                  <div key={m.title} className="flex flex-col gap-2">
                    <dt className="type-card-title-l text-primary">{m.title}</dt>
                    <dd className="type-body-m text-muted-foreground">{m.copy}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
