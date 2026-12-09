import Image from "next/image";
import { workCategories, type WorkShowcase } from "@/config/work";

const categoryLabel = Object.fromEntries(workCategories.map((c) => [c.id, c.label]));

// Figma component "Work Card" (368×587): card fill, radius 20, 250px image on top, then
// eyebrow, title, attendees + location, divider, services.
// Text one step larger than Figma (client: "font size barate hobe"): 24px title/stats, 16px services/link.
// Content follows the capabilities brochure "Event Showcase" pages: attendees, duration, location,
// session format and the full "Services Delivered" list grouped by pillar.
// No detail pages for now (client), so the card has no "Explore Details" link and no hover state.
export default function WorkCard({ work }: { work: WorkShowcase }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-card">
      <div className="relative aspect-[366/250] overflow-hidden">
        <Image
          src={work.image}
          alt={`${work.title} in ${work.location}, produced by DXG`}
          fill
          placeholder="blur"
          quality={90}
          sizes="(min-width: 1920px) 460px, (min-width: 1280px) 384px, (min-width: 1024px) 310px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col gap-3">
          <p className="type-eyebrow text-primary">{categoryLabel[work.category]} event</p>
          <h3 className="type-process-title text-foreground">{work.title}</h3>
          {work.format && <p className="type-body-s text-muted-foreground">{work.format}</p>}
        </div>

        {/* Stats Row */}
        <dl className="flex flex-wrap gap-x-8 gap-y-4">
          {[
            { label: "Attendees", value: work.attendees },
            { label: "Duration", value: work.duration },
            { label: "Location", value: work.location },
          ]
            .filter((stat) => stat.value)
            .map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="type-label-caps text-muted-foreground">{stat.label}</dt>
                <dd className="order-first type-process-title text-foreground tabular-nums">{stat.value}</dd>
              </div>
            ))}
        </dl>

        {/* Services */}
        <div className="flex flex-col gap-3 border-t border-border pt-5">
          <p className="type-label-caps text-muted-foreground">Services delivered</p>
          <dl className="flex flex-col gap-3">
            {work.services.map((group) => (
              <div key={group.pillar} className="flex flex-col gap-1">
                <dt className="type-label-caps text-primary">{group.pillar}</dt>
                {group.items.map((item) => (
                  <dd key={item} className="type-body-m text-muted-foreground">
                    {item}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
