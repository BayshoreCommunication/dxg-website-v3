import Reveal from "@/component/motion/Reveal";
import { ctaLinks } from "@/config/site";
import Button from "@/component/ui/Button";

// Figma: Homepage Desktop 1440 — V3 → "CTA Section"
// Section padding 0 / 128 bottom. CTA Banner: radius 24, padding 80/88, card fill + linear wash,
// 1px primary-border-hover stroke, two radial glows, outlined "?" decor (520px, 2px stroke, 50%).
export default function CtaSection() {
  return (
    <section aria-labelledby="cta-heading" className="bg-background pb-12 md:pb-16 lg:pb-20">
      <div className="site-container">
        <Reveal>
          <div className="relative isolate flex flex-col gap-10 overflow-hidden rounded-feature border border-primary-border-hover bg-card bg-[linear-gradient(100deg,transparent_35%,rgb(31_188_234/0.16))] px-6 py-12 sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-20 lg:py-[88px]">
            {/* Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[260px] -right-[248px] -z-10 size-[700px] rounded-full bg-[radial-gradient(closest-side,rgb(31_188_234/0.22),transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[180px] -left-[220px] -z-10 size-[500px] rounded-full bg-[radial-gradient(closest-side,rgb(0_131_213/0.12),transparent)]"
            />

            {/* Decor Mark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -right-10 -z-10 text-[320px] leading-none font-semibold text-transparent opacity-50 select-none md:text-[520px]"
              style={{ WebkitTextStroke: "2px var(--color-number-outline)" }}
            >
              ?
            </span>

            {/* CTA Copy */}
            <div className="flex max-w-[628px] flex-col gap-6">
              <p className="type-eyebrow text-primary">Start here</p>
              <h2 id="cta-heading" className="type-section-h2 text-foreground">
                What does your next event need to <span className="text-primary">accomplish?</span>
              </h2>
              <p className="type-body-l text-muted-foreground">
                Tell us about it, and we&apos;ll show you how we&apos;d plan and produce it.
              </p>
            </div>

            {/* CTA Actions */}
            <div className="flex w-full flex-col gap-4 sm:w-max sm:min-w-[216px] sm:shrink-0">
              <Button href={ctaLinks.producer} variant="primary" size="lg" arrow className="px-8">
                Let&apos;s Have a Conversation
              </Button>
              <Button href={ctaLinks.proposal} variant="outline" size="lg" className="px-8">
                Request a Proposal
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
