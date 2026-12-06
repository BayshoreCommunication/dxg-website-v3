import Image from "next/image";
import CountUp from "@/component/motion/CountUp";
import Reveal from "@/component/motion/Reveal";
import { showUpCards, teamStats } from "@/config/about";
import statsImage from "@/public/assets/about/team-experience.jpg";

// Figma: About → "How We Show Up". Photo cards (radius 24) with the title and copy over a
// bottom gradient — three in one row (client update) — then the "Our Team Experience" stats panel.
// Photos are placeholders: the client is sending real event images.
export default function ShowUpSection() {
  return (
    <section aria-labelledby="show-up-heading" className="bg-background py-12 md:py-16 lg:py-20">
      <div className="site-container flex flex-col gap-6 md:gap-8">
        <Reveal y={12}>
          <h2 id="show-up-heading" className="text-center type-eyebrow text-primary md:text-left">
            How we show up
          </h2>
        </Reveal>

        <div className="flex flex-col gap-4 md:gap-5">
          {/* Feature Cards */}
          <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
            {showUpCards.map((card, i) => (
              <li key={card.title}>
                <Reveal delay={0.08 * i} className="h-full">
                  <article className="group relative isolate flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-feature border border-border p-6 transition-colors duration-500 hover:border-primary-border-hover md:min-h-[380px] lg:min-h-[420px] lg:p-7">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      placeholder="blur"
                      quality={90}
                      sizes="(min-width: 1920px) 470px, (min-width: 1280px) 390px, (min-width: 768px) 33vw, 100vw"
                      className="-z-20 object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
                    />
                    {/* Figma "Gradient": dark from the bottom so the copy reads */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(8_13_18/0.95)_0%,rgb(8_13_18/0.7)_35%,rgb(8_13_18/0.1)_70%,transparent)]"
                    />
                    <h3 className="type-process-title text-foreground">{card.title}</h3>
                    <p className="mt-2 max-w-[440px] type-body-s text-foreground/80">{card.copy}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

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

              <h3 className="type-label-caps text-muted-foreground">Our team experience</h3>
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
      </div>
    </section>
  );
}
