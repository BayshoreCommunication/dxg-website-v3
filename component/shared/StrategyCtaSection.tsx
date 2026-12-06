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

/** Outlined headset — Figma banner decor */
function HeadsetDecor() {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 -right-6 -z-10 size-[260px] -translate-y-1/2 text-white/[0.07] md:right-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M22 66V58a38 38 0 0176 0v8" />
      <rect x="16" y="62" width="18" height="30" rx="7" />
      <rect x="86" y="62" width="18" height="30" rx="7" />
      <path d="M95 92v4a14 14 0 01-14 14H66" />
      <rect x="50" y="104" width="16" height="10" rx="5" />
    </svg>
  );
}

// Figma component "Strategy CTA Section" (Capabilities, Work, About): padding 144/128, gap 64.
// "Let's Talk About Your Event" header + 3 option cards, then the "This isn't a sales call" banner.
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
        <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="flex flex-col items-center gap-6 md:items-start">
            <p className="type-eyebrow text-primary">Start here</p>
            <h2 id="strategy-cta-heading" className="type-section-h2 text-foreground">
              Let&apos;s Talk About
              <br />
              <span className="text-primary">Your Event</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[420px]">
            <p className="type-body-l text-muted-foreground">
              Tell us what your next event needs to accomplish, and we&apos;ll show you how we&apos;d plan and produce
              it.
            </p>
          </Reveal>
        </div>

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
          <div className="relative isolate flex flex-col items-center gap-8 overflow-hidden rounded-feature border border-primary/40 bg-card bg-[linear-gradient(100deg,transparent_25%,rgb(0_131_213/0.35))] px-6 py-10 text-center sm:px-10 md:flex-row md:justify-between md:px-12 md:py-14 md:text-left lg:px-16">
            <HeadsetDecor />
            <p className="max-w-[440px] type-pull-quote text-foreground">
              This isn&apos;t a sales call. It&apos;s a working session about your next event.
            </p>
            <div className="flex flex-col items-center gap-3 md:items-start">
              <Button href={ctaLinks.producer} variant="primary" size="lg" arrow className="px-8">
                Let&apos;s Have a Conversation
              </Button>
              <p className="max-w-[260px] type-caption text-muted-foreground">
                No pressure. No pitch deck. Just a conversation about your event.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
