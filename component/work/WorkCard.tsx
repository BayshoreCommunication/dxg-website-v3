import Image from "next/image";
import Link from "next/link";
import { workCategories, type WorkShowcase } from "@/config/work";

const numberFormat = new Intl.NumberFormat("en-US");
const categoryLabel = Object.fromEntries(workCategories.map((c) => [c.id, c.label]));

// Figma component "Work Card" (368×587): card fill, radius 20, 250px image on top, then
// eyebrow, title, attendees + location, divider, services, "Explore Details →".
// Text one step larger than Figma (client: "font size barate hobe"): 24px title/stats, 16px services/link.
// The whole card is clickable (the link stretches over it).
export default function WorkCard({ work }: { work: WorkShowcase }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-card transition-colors duration-300 hover:border-primary-border-hover">
      <div className="relative aspect-[366/250] overflow-hidden">
        <Image
          src={work.image}
          alt={`${work.title} in ${work.location}, produced by DXG`}
          fill
          placeholder="blur"
          quality={90}
          sizes="(min-width: 1920px) 460px, (min-width: 1280px) 384px, (min-width: 1024px) 310px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col gap-3">
          <p className="type-eyebrow text-primary">{categoryLabel[work.category]} event</p>
          <h3 className="min-h-[2lh] type-process-title text-foreground">{work.title}</h3>
        </div>

        {/* Stats Row */}
        <dl className="flex gap-8">
          <div className="flex flex-col gap-1">
            <dt className="type-label-caps text-muted-foreground">Attendees</dt>
            <dd className="order-first type-process-title text-foreground tabular-nums">
              {numberFormat.format(work.attendees)}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="type-label-caps text-muted-foreground">Location</dt>
            <dd className="order-first type-process-title text-foreground">{work.location}</dd>
          </div>
        </dl>

        {/* Services */}
        <div className="flex flex-col gap-2 border-t border-border pt-5">
          <p className="type-label-caps text-muted-foreground">Services</p>
          <p className="type-body-m text-muted-foreground">{work.services}</p>
        </div>

        <Link
          href={`/work/${work.slug}`}
          className="mt-auto inline-flex items-center gap-2 pt-2 type-button-l text-primary transition-colors after:absolute after:inset-0 after:content-[''] hover:text-primary-hover"
        >
          Explore Details
          <span className="sr-only">
            : {work.title}, {work.location}
          </span>
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
