import Image from "next/image";
import CountUp from "@/component/motion/CountUp";
import Reveal from "@/component/motion/Reveal";
import { teamStats } from "@/config/about";
import statsImage from "@/public/assets/about/team-experience.jpg";

// Figma: About → "Our Team Experience" stats panel. The "How We Show Up" photo cards above it
// were removed per client; a brochure-based "How we work" section is planned in their place.
export default function TeamExperienceSection() {
  return (
    <section aria-labelledby="team-experience-heading" className="bg-background pt-12 md:pt-16 lg:pt-20">
      <div className="site-container">
        {/* Team Experience Panel */}
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[28px] border border-white/15 px-6 py-10 text-center md:px-12 md:py-12 md:text-left lg:px-16 lg:py-14">
            <Image
              src={statsImage}
              alt=""
              fill
              placeholder="blur"
              quality={90}
              sizes="(min-width: 1920px) 1440px, (min-width: 1280px) 1200px, 100vw"
              className="-z-20 object-cover"
            />
            {/* Figma: black 79% over the photo + ambient cyan glow */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/80" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_90%_at_10%_100%,rgb(31_188_234/0.18),transparent_70%)]"
            />

            <h2 id="team-experience-heading" className="type-label-caps text-muted-foreground">
              Our team experience
            </h2>
            <dl className="mt-6 flex flex-col items-center gap-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-12 md:justify-start lg:gap-x-16">
              {teamStats.map((s, i) => (
                <div key={s.label} className="flex flex-col items-center gap-2 md:items-start">
                  <dt className="type-label-caps text-muted-foreground">{s.label}</dt>
                  {/* value sits first visually, label stays first for screen readers */}
                  <dd className="order-first flex items-baseline type-outline-l tracking-tight text-primary">
                    {s.prefix}
                    <CountUp to={s.value} delay={0.15 * i} />+
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
