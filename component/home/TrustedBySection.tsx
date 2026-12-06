import Image from "next/image";
import Marquee from "@/component/motion/Marquee";
import { clientLogos } from "@/config/clients";

// Figma: Homepage Desktop 1440 — V3 → "Trusted By Section"
// Logo Tile: white, 208×96, radius 20; logo max 160×48, contained. Track gap 24.
// `showLabel`: interior pages (Capabilities) show the "Trusted by" eyebrow above the slider.
export default function TrustedBySection({ showLabel = false }: { showLabel?: boolean }) {
  return (
    <section
      aria-labelledby="trusted-by-heading"
      className={`bg-background ${showLabel ? "flex flex-col gap-6 py-4 md:gap-8 md:py-6" : "py-4 md:py-6"}`}
    >
      {showLabel ? (
        <div className="site-container text-center md:text-left">
          <h2 id="trusted-by-heading" className="type-eyebrow text-primary">
            Trusted by
          </h2>
        </div>
      ) : (
        <h2 id="trusted-by-heading" className="sr-only">
          Trusted by
        </h2>
      )}

      {/* Logo Slider — edges fade out (Figma "Logo Edge Mask") */}
      <Marquee
        speed={40}
        gap={24}
        className="[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        {clientLogos.map((c) => (
          <div
            key={c.name}
            className="flex h-24 w-52 shrink-0 items-center justify-center rounded-card bg-white px-6"
          >
            {/* Figma: logo max 160×48, contained — every file (SVG or PNG) scales to fit this box */}
            <div className="relative h-12 w-40">
              <Image
                src={c.logo}
                alt={c.name}
                fill
                sizes="160px"
                unoptimized
                loading="eager"
                draggable={false}
                className="object-contain select-none"
              />
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
