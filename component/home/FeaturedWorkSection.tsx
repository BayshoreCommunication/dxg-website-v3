import CaseStudyTile from "@/component/home/CaseStudyTile";
import Reveal from "@/component/motion/Reveal";
import { featuredMosaic } from "@/config/case-studies";
import Button from "@/component/ui/Button";

// Figma: Homepage Desktop 1440 — V3 → "Case Studies Section"
// Padding 128 top/bottom, gap 64. Header in the 1152 column; mosaic is near full-bleed (24px gutter), gap 8.
export default function FeaturedWorkSection() {
  return (
    <section aria-labelledby="featured-work-heading" className="bg-background py-12 md:py-16 lg:py-20">
      <div className="flex flex-col gap-8 md:gap-10 lg:gap-12">
        {/* Featured Work Header */}
        <div className="site-container flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <Reveal className="flex flex-col items-center gap-6 md:items-start">
            <p className="type-eyebrow text-primary">Experiences we&apos;ve created</p>
            <h2 id="featured-work-heading" className="type-section-h2 text-foreground">
              Featured Work
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Button href="/work" variant="outline" size="sm" arrow>
              View all Event Showcases
            </Button>
          </Reveal>
        </div>

        {/* Case Study Mosaic */}
        <div className="flex flex-col gap-2 px-4 sm:px-6">
          {featuredMosaic.map((row) => {
            const tall = (
              <Reveal key={row.tall.slug} className="md:h-full">
                <CaseStudyTile study={row.tall} variant="tall" />
              </Reveal>
            );
            const stacked = (
              <div key="stacked" className="flex flex-col gap-2">
                {row.stacked.map((study, i) => (
                  <Reveal key={study.slug} delay={0.08 * (i + 1)}>
                    <CaseStudyTile study={study} variant="short" />
                  </Reveal>
                ))}
              </div>
            );

            return (
              <div key={row.tall.slug} className="grid gap-2 md:grid-cols-2">
                {row.tallSide === "left" ? [tall, stacked] : [stacked, tall]}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
