import Reveal from "@/component/motion/Reveal";
import { CALENDLY_URL } from "@/lib/contact";

// Calendly colours matched to the site (applied on Calendly plans that allow it).
const embedSrc = `${CALENDLY_URL}?${new URLSearchParams({
  hide_gdpr_banner: "1",
  background_color: "13181c",
  text_color: "ffffff",
  primary_color: "1fbcea",
})}`;

// "Book your DXG Insight Session": the same Calendly scheduler the old contact page embedded.
export default function BookingSection() {
  return (
    <section id="book" aria-labelledby="book-heading" className="scroll-mt-24 bg-background pt-12 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20">
      <div className="site-container grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
        <Reveal className="flex flex-col items-center gap-6 text-center md:items-start md:text-left lg:sticky lg:top-28">
          <p className="type-eyebrow text-primary">Schedule a call</p>
          <h2 id="book-heading" className="type-section-h2 text-foreground">
            Book Your DXG
            <br />
            <span className="text-primary">Insight Session.</span>
          </h2>
          <p className="max-w-[440px] type-body-l text-muted-foreground">
            Choose a time to talk through your event goals, production needs, and the smartest next step with the DXG
            team.
          </p>
          <ul className="flex flex-col gap-3 type-body-m text-foreground">
            {["30 minutes with the DXG team", "Video call, link sent on confirmation", "No pressure. No pitch deck."].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-feature border border-border bg-card shadow-card">
            <iframe
              src={embedSrc}
              title="Book a DXG Insight Session on Calendly"
              loading="lazy"
              className="block h-[720px] w-full"
            />
          </div>
          <p className="mt-3 type-caption text-muted-foreground">
            Calendly not loading?{" "}
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Open the booking page
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
