// Placeholder grid while a page of articles that wasn't prerendered loads.
export default function InsightsGridSkeleton() {
  const pulse = "animate-pulse motion-reduce:animate-none";
  return (
    <section id="articles" aria-busy="true" aria-label="Loading articles" className="scroll-mt-24 bg-background">
      <ul className="site-container grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {Array.from({ length: 9 }, (_, i) => (
          <li key={i} className="overflow-hidden rounded-card border border-border bg-card">
            <div className={`aspect-[750/383] bg-surface ${pulse}`} />
            <div className="flex flex-col gap-4 p-6">
              <div className={`h-3 w-24 rounded-full bg-primary/20 ${pulse}`} />
              <div className={`h-5 w-full rounded-full bg-surface ${pulse}`} />
              <div className={`h-5 w-2/3 rounded-full bg-surface ${pulse}`} />
              <div className={`mt-4 h-3 w-40 rounded-full bg-surface ${pulse}`} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
