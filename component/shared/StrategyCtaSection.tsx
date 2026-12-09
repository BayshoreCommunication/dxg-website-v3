import Link from "next/link";
import Reveal from "@/component/motion/Reveal";
import Button from "@/component/ui/Button";
import { ctaLinks } from "@/config/site";

const options = [
  {
    title: "Start a Conversation",
    copy: "Walk through your goals, audience, and program with a producer before anything is quoted.",
    href: ctaLinks.producer,
  },
  {
    title: "Get a Proposal",
    copy: "A proposal built around what your event needs to accomplish, with each line explained.",
    href: ctaLinks.proposal,
  },
  {
    title: "Produce It Together",
    copy: "We work alongside your team from planning through the post-event debrief.",
    href: ctaLinks.contact,
  },
];

// Figma component "Strategy CTA Section" (Capabilities, Work, About): padding 144/128, gap 64.
// "Let's Talk About Your Event" header + 3 option cards, then the centred banner.
// Client update: the "Tell us what your next event needs…" line moved from the header into the
// banner, the headset decor and the "No pressure. No pitch deck." caption were removed, and the
// button is larger and centred.
export default function StrategyCtaSection() {
  return (
    <section
      aria-labelledby="strategy-cta-heading"
      className="relative isolate overflow-hidden bg-background py-12 md:py-16 lg:py-20"
    >
      {/* soft glow, top left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 -z-10 size-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(31_188_234/0.12),transparent)]"
      />

      <div className="site-container flex flex-col gap-8 md:gap-10 lg:gap-12">
        {/* Header */}
        <Reveal className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
          <p className="type-eyebrow text-primary">Start here</p>
          <h2 id="strategy-cta-heading" className="type-section-h2 text-foreground">
            Let&apos;s Talk About
            <br />
            <span className="text-primary">Your Event</span>
          </h2>
        </Reveal>

        {/* Option Cards */}
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {options.map((o, i) => (
            <li key={o.title}>
              <Reveal delay={0.08 * i} className="h-full">
                <Link
                  href={o.href}
                  className="group flex h-full flex-col gap-3 rounded-card border border-border bg-card bg-[linear-gradient(225deg,rgb(31_188_234/0.14),transparent_55%)] p-6 transition-colors duration-300 hover:border-primary-border-hover"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="type-card-title-l text-foreground">{o.title}</h3>
                    <span
                      aria-hidden="true"
                      className="text-primary opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      →
                    </span>
                  </div>
                  <p className="type-body-m text-muted-foreground">{o.copy}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Strategy Banner */}
        <Reveal>
          <div className="relative isolate flex flex-col items-center gap-8 overflow-hidden rounded-feature border border-primary/40 bg-card bg-[radial-gradient(ellipse_70%_120%_at_50%_120%,rgb(0_131_213/0.35),transparent_70%)] px-6 py-12 text-center sm:px-10 md:gap-10 md:px-12 md:py-16 lg:px-16 lg:py-20">
            <p className="max-w-[760px] type-pull-quote text-foreground md:text-[2rem] md:leading-[1.25]">
              Tell us what your next event needs to accomplish, and we&apos;ll show you how we&apos;d plan and
              produce it.
            </p>
            <Button href={ctaLinks.producer} variant="primary" size="xl" arrow>
              Let&apos;s Have a Conversation
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
