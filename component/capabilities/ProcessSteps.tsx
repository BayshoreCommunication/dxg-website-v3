import { Fragment } from "react";
import Reveal from "@/component/motion/Reveal";
import { processSteps } from "@/config/capabilities";

function StepArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-7 shrink-0 rotate-90 self-center text-primary md:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

// Figma: Capabilities → process row under the services grid.
// Shape → Produce → Support: card fill, primary/30 stroke, radius 20, cyan arrows between.
export default function ProcessSteps() {
  return (
    <div>
      <h3 className="sr-only">How we work</h3>
      <ol className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-4">
        {processSteps.map((step, i) => (
          <Fragment key={step.title}>
            {i > 0 && (
              <li aria-hidden="true" className="flex justify-center">
                <StepArrow />
              </li>
            )}
            <li className="flex-1">
              <Reveal delay={0.08 * i} className="h-full">
                <div className="flex h-full flex-col gap-2 rounded-card border border-primary/30 bg-card px-6 py-6 text-center transition-colors duration-300 hover:border-primary-border-hover md:text-left lg:px-7">
                  <p className="type-pillar-title text-foreground">{step.title}</p>
                  <p className="type-body-m text-muted-foreground">{step.copy}</p>
                </div>
              </Reveal>
            </li>
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
