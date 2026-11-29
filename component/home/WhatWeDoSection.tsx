import Link from "next/link";
import Reveal from "@/component/motion/Reveal";
import { serviceLinks, type NavLink } from "@/config/site";

// Figma: Homepage Desktop 1440 — V3 → "What We Do Section"
// Padding 144/128, gap 64. Pillar panels 368×489 (radius 24, padding 40, gap 32), gap 24.
// Outcome cards: icon-tile fill, primary-border-hover stroke, radius 20, padding 24.

const service = (label: string): NavLink => {
  const link = serviceLinks.find((s) => s.label === label);
  if (!link) throw new Error(`Unknown service: ${label}`);
  return link;
};

const pillars = [
  {
    label: "Pillar one",
    number: "01",
    title: "Shape",
    description: "Decide what the event needs to say and how it should feel.",
    services: [
      service("Event Creative & Experience Design"),
      service("Event Content Production"),
      service("Attendee Engagement"),
    ],
  },
  {
    label: "Pillar two",
    number: "02",
    title: "Produce",
    description: "Plan it, build it and call the show.",
    services: [
      service("Event Production Management"),
      service("Audiovisual Production"),
      service("Hybrid & Virtual Event Production"),
    ],
  },
  {
    label: "Pillar three",
    number: "03",
    title: "Support",
    description: "Keep speakers, content and your team covered before, during and after.",
    services: [service("Event Videography & Photography"), service("Meeting Planning Support")],
  },
];

const outcomes = [
  { title: "Clarity.", copy: "You know what it says, how it looks and what it costs before you commit." },
  { title: "Control.", copy: "One producer owns the show, with no handoffs." },
  { title: "Confidence.", copy: "Your whole team is covered, start to finish." },
];

export default function WhatWeDoSection() {
  return (
    <section
      aria-labelledby="what-we-do-heading"
      className="relative isolate overflow-hidden bg-background py-12 md:py-16 lg:py-20"
    >
      {/* soft glow behind the heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_40%_at_15%_0%,rgb(31_188_234/0.12),transparent_70%)]"
      />

      <div className="site-container flex flex-col gap-8 md:gap-10 lg:gap-12">
        {/* What We Do Header */}
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <Reveal className="flex flex-col items-center gap-6 lg:items-start">
            <p className="type-eyebrow text-primary">What we do</p>
            <h2 id="what-we-do-heading" className="type-section-h2 text-foreground">
              Shape. Produce.
              <br />
              <span className="text-primary">Support.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:max-w-[420px]">
            <p className="type-body-l text-muted-foreground">
              We shape, produce and support your event, so you have clarity, control and confidence.
            </p>
          </Reveal>
        </div>

        {/* Pillar Panels */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={0.08 * i} className="h-full">
              <article className="relative isolate flex h-full flex-col gap-8 overflow-hidden rounded-feature border border-border bg-card p-8 lg:min-h-[489px] lg:p-10">
                {/* Corner Glow + Top Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[220px] -right-[230px] -z-10 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(31_188_234/0.22),transparent)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-l from-primary/70 via-primary/20 to-transparent"
                />

                {/* Pillar Top */}
                <div className="flex items-start justify-between">
                  <p className="type-label-caps text-primary">{p.label}</p>
                  <span aria-hidden="true" className="type-outline-l text-outline">
                    {p.number}
                  </span>
                </div>

                {/* Pillar Copy */}
                <div className="flex flex-col gap-3">
                  <h3 className="type-pillar-title text-primary">{p.title}</h3>
                  <p className="type-body-m text-muted-foreground">{p.description}</p>
                </div>

                {/* Service Links */}
                <ul className="divide-y divide-border border-y border-border">
                  {p.services.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="group flex items-center justify-between gap-4 px-1 py-5 type-body-l text-foreground transition-colors hover:text-primary"
                      >
                        {s.label}
                        <span
                          aria-hidden="true"
                          className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Outcomes Block */}
        <div className="flex flex-col gap-6">
          <Reveal className="flex items-center gap-6">
            <h3 className="shrink-0 type-label-caps text-primary">Outcomes customers receive</h3>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {outcomes.map((o, i) => (
              <Reveal key={o.title} delay={0.08 * i} className="h-full">
                <div className="flex h-full flex-col gap-2 rounded-card border border-primary-border-hover bg-icon-tile p-6">
                  <h4 className="type-card-title-l text-primary">{o.title}</h4>
                  <p className="type-body-m text-foreground">{o.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
