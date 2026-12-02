import CountUp from "@/component/motion/CountUp";
import Reveal from "@/component/motion/Reveal";
import PlayheadReveal from "@/component/motion/PlayheadReveal";
import { ctaLinks } from "@/config/site";
import Button from "@/component/ui/Button";

// Figma: Homepage Desktop 1440 — V3 → "Text Build Section"
// `prefix` stays static; `value` counts up from 0 when the card scrolls into view.
const stats = [
  { value: 5000, label: "Completed events" },
  { value: 300, label: "Combined years experience" },
  { prefix: "50–", value: 10000, label: "Project size (attendees)" },
];

export default function TextBuildSection() {
  return (
    <section
      aria-labelledby="text-build-heading"
      data-header-dock
      className="relative isolate scroll-mt-20 overflow-hidden bg-background md:scroll-mt-24"
    >
      {/* Ambient Glow — soft gradients, no hard edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_85%_0%,rgb(31_188_234/0.16),transparent_70%),radial-gradient(ellipse_50%_50%_at_0%_100%,rgb(0_131_213/0.07),transparent_70%)]"
      />

      <div className="site-container @container flex flex-col gap-6 pt-12 pb-8 md:gap-8 md:pt-16 md:pb-10 lg:gap-10 lg:pt-20 lg:pb-12">
        {/* Hero Eyebrow */}
        <Reveal y={12}>
          <p className="type-eyebrow text-primary">An audiovisual production agency</p>
        </Reveal>

        {/* Text Build Headline */}
        <h1 id="text-build-heading" className="type-hero-headline text-foreground">
          <PlayheadReveal
            lines={[
              { text: "Led by Producers." },
              { text: "Built for Planners.", className: "text-primary" },
            ]}
          />
        </h1>

        {/* Text Build Support Row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          {/* Support Copy */}
          <Reveal delay={0.35} className="flex max-w-[524px] flex-col gap-8 lg:w-[45.5%] lg:max-w-none">
            <p className="type-body-l text-muted-foreground">
              Audiovisual production for conferences, general sessions and hybrid events nationwide, planned around
              what your event needs to accomplish.
            </p>

            {/* Hero Actions */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button href={ctaLinks.proposal} variant="primary" size="lg" arrow>
                Request a Proposal
              </Button>
              <Button href={ctaLinks.producer} variant="outline" size="lg">
                Let&apos;s Have a Conversation
              </Button>
            </div>
          </Reveal>

          {/* Hero Stats Group */}
          <Reveal delay={0.45} className="flex w-full flex-col gap-4 lg:w-1/2">
            <h2 className="type-label-caps text-primary">Our team experience</h2>
            <dl className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-card border border-border bg-card/40 bg-[linear-gradient(180deg,rgb(255_255_255/0.035),transparent_70%)] backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="group/stat relative flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-500 hover:bg-primary/[0.06] sm:flex-col sm:items-start sm:justify-start sm:gap-3 sm:p-7"
                >
                  {/* accent line that draws in on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-linear-to-r from-transparent via-primary to-transparent transition-transform duration-700 ease-out-expo group-hover/stat:scale-x-100 motion-reduce:transition-none"
                  />
                  <dt className="text-right type-label-caps text-muted-foreground sm:min-h-[2lh] sm:text-left">{s.label}</dt>
                  {/* value sits first visually, label stays first for screen readers */}
                  <dd className="order-first flex items-baseline text-[clamp(1.75rem,2.6cqi,2.5rem)] leading-none font-semibold tracking-tight text-primary">
                    {s.prefix}
                    <CountUp to={s.value} delay={0.15 * i} />
                    <span className="mt-[0.08em] ml-0.5 self-start text-[0.6em] leading-none text-primary/70">+</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
