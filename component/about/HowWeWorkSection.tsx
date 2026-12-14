import ProcessTimeline from "@/component/about/ProcessTimeline";
import Reveal from "@/component/motion/Reveal";

// About → "How we work". The timeline changes direction rather than merely shrinking: it reads
// left-to-right on desktop and top-to-bottom on small screens. Sizes follow the client's 1440 / 390
// mockups.
export default function HowWeWorkSection() {
  return (
    <section aria-labelledby="how-we-work-heading" className="bg-background pt-10 pb-12 md:py-16 lg:py-20">
      <div className="site-container flex flex-col gap-7 max-lg:px-6 lg:gap-13.5">
        <Reveal className="flex flex-col items-center text-center">
          <p className="text-[0.71875rem] leading-normal font-medium tracking-[0.22em] text-muted-foreground/80 uppercase lg:text-sm">
            How we work
          </p>
          <h2
            id="how-we-work-heading"
            className="mt-3 text-[1.875rem] leading-[1.2] font-semibold tracking-[-0.015em] text-foreground md:text-[2.5rem] lg:mt-4.5 lg:text-[3.25rem] lg:leading-[1.154]"
          >
            <span className="lg:hidden">
              Clarity in the plan.
              <br />
              Control on show day.
              <br />
              <span className="text-primary">Confidence in the result.</span>
            </span>
            <span className="hidden lg:block">
              Clarity in the plan. Control on show day.
              <br />
              <span className="text-primary">Confidence in the result.</span>
            </span>
          </h2>
          <p className="mt-2.5 text-sm leading-normal font-normal text-muted-foreground/90 lg:text-[1.09375rem] lg:leading-[1.6]">
            Producer-led from first call to final recap.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-card border border-border/70 bg-card px-[22px] py-6 lg:rounded-[28px] lg:px-8 lg:py-12">
            <ProcessTimeline />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
