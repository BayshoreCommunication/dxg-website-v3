"use client";

import { useEffect, useState } from "react";
import Button from "@/component/ui/Button";
import { ctaLinks } from "@/config/site";

// Shown when the blog API can't be reached and there's no saved copy of the page yet.
// (Once a page has loaded, an outage keeps serving the saved copy instead.)
export default function InsightsError({ error, retry }: { error: unknown; retry: () => void }) {
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section
      data-hero
      className="relative isolate -mt-20 flex flex-1 items-center overflow-hidden bg-background pt-32 pb-16 md:-mt-24 md:pt-40 md:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgb(31_188_234/0.14),transparent_70%)]"
      />
      <div className="site-container flex flex-col items-center gap-6 text-center">
        <p className="type-eyebrow text-primary">Insights</p>
        <h1 className="max-w-[720px] type-section-h2 text-foreground">
          Our articles are <span className="text-primary">taking a moment.</span>
        </h1>
        <p role="alert" className="max-w-[520px] type-body-l text-muted-foreground">
          We couldn&apos;t load the articles right now. Please try again in a few seconds.
        </p>
        <div className="mt-2 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
          <Button
            variant="primary"
            size="lg"
            arrow
            disabled={retrying}
            onClick={() => {
              setRetrying(true);
              retry();
              setTimeout(() => setRetrying(false), 4000);
            }}
          >
            {retrying ? "Trying again…" : "Try again"}
          </Button>
          <Button href={ctaLinks.producer} variant="outline" size="lg">
            Talk to a Producer
          </Button>
        </div>
      </div>
    </section>
  );
}
