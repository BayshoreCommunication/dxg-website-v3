// Shown while an article that wasn't prerendered loads for the first time (same shape as ArticleHero).
export default function ArticleSkeleton() {
  const bar = "animate-pulse rounded-full bg-surface motion-reduce:animate-none";
  return (
    <section
      aria-busy="true"
      aria-label="Loading article"
      data-hero
      className="relative isolate -mt-20 flex min-h-[560px] items-end overflow-hidden bg-background pt-32 pb-10 md:-mt-24 md:min-h-[600px] md:pt-40 md:pb-12 lg:min-h-[640px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_60%_at_80%_10%,rgb(31_188_234/0.14),transparent_70%)]"
      />
      <div className="site-container flex flex-col items-center gap-6 md:items-start">
        <div className={`${bar} h-3 w-48`} />
        <div className={`${bar} h-3 w-28 bg-primary/30`} />
        <div className="flex w-full max-w-[880px] flex-col items-center gap-3 md:items-start">
          <div className={`${bar} h-12 w-full`} />
          <div className={`${bar} h-12 w-3/4`} />
        </div>
        <div className={`${bar} h-4 w-full max-w-[640px]`} />
        <div className={`${bar} h-4 w-64`} />
      </div>
    </section>
  );
}
