import Image from "next/image";
import Reveal from "@/component/motion/Reveal";
import { leaders } from "@/config/about";
import LeaderBio from "@/component/about/LeaderBio";

const cardShape = "flex h-full flex-col rounded-card border p-6 lg:p-7";

// Figma: About → "Our Leadership Team". Header (eyebrow + H2 left, body right), then
// 3-column cards (6, per client): portrait headshot beside name + cyan role, then bio. Card fill + primary stroke, radius 20.
export default function LeadershipSection() {
  return (
    <section aria-labelledby="leadership-heading" className="bg-background py-12 md:py-16 lg:py-20">
      <div className="site-container flex flex-col gap-8 md:gap-10 lg:gap-12">
        {/* Header */}
        <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="flex flex-col items-center gap-6 md:items-start">
            <p className="type-eyebrow text-primary">Leadership</p>
            <h2 id="leadership-heading" className="type-section-h2 text-foreground">
              Our Leadership
              <br />
              <span className="text-primary">Team.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[440px]">
            <p className="type-body-l text-muted-foreground">
              The people behind DXG&apos;s shows bring creativity, technical expertise, and hands-on experience from
              both the venue and independent sides of the industry. From planning to show day, our leadership team works
              as an extension of yours.
            </p>
          </Reveal>
        </div>

        {/* Leader Cards */}
        <ul className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {leaders.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={0.08 * (i % 3)} className="h-full">
                <article
                  className={`${cardShape} gap-5 border-primary/30 bg-card bg-[linear-gradient(225deg,rgb(31_188_234/0.12),transparent_55%)] transition-colors duration-300 hover:border-primary-border-hover`}
                >
                  {/* client: the old 64px thumbnails were too small; portrait + name side by side */}
                  <div className="flex items-end gap-5">
                    {/* frame matches the portraits' dark backdrop; each photo is offset (photoTop) so
                        every head has the same room above it (client) */}
                    <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-2xl border border-border bg-background md:h-36 md:w-32">
                      {p.photo && (
                        <div className="absolute inset-x-0 bottom-0" style={{ top: `${p.photoTop ?? 0}%` }}>
                          <Image
                            src={p.photo}
                            alt={`Portrait of ${p.name}`}
                            fill
                            quality={90}
                            sizes="128px"
                            className="object-cover object-top"
                          />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-1 pb-1">
                      <h3 className="type-card-title-l text-foreground">{p.name}</h3>
                      <p className="type-nav-link text-primary">{p.role}</p>
                    </div>
                  </div>
                  <LeaderBio bio={p.bio} />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
