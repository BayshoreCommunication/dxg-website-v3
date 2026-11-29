import type { Metadata } from "next";
import Footer from "@/component/layout/Footer";
import Navbar from "@/component/layout/Navbar";
import Button from "@/component/ui/Button";
import { ctaLinks } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
};

// Branded 404 — also shown for pages that are linked but not built yet.
export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main className="relative isolate flex flex-1 items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgb(31_188_234/0.14),transparent_70%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[10rem] leading-none font-semibold text-transparent opacity-40 select-none sm:text-[16rem] lg:text-[22rem]"
          style={{ WebkitTextStroke: "2px var(--color-number-outline)" }}
        >
          404
        </span>

        <div className="site-container flex flex-col items-center gap-6 py-20 text-center md:py-28">
          <p className="type-eyebrow text-primary">Error 404</p>
          <h1 className="max-w-[720px] type-section-h2 text-foreground">
            This page is still <span className="text-primary">in production.</span>
          </h1>
          <p className="max-w-[520px] type-body-l text-muted-foreground">
            The page you&apos;re looking for has moved or isn&apos;t live yet. Head back to the homepage, or talk to a
            producer about your next event.
          </p>
          <div className="mt-2 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
            <Button href="/" variant="primary" size="lg" arrow>
              Back to home
            </Button>
            <Button href={ctaLinks.producer} variant="outline" size="lg">
              Talk to a Producer
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
