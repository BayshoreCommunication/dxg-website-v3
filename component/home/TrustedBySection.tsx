import Image from "next/image";
import Marquee from "@/component/motion/Marquee";
import { clientLogos } from "@/config/clients";

// Figma: Homepage Desktop 1440 — V3 → "Trusted By Section"
// Logo Tile: white, 208×96, radius 20; logo max 160×48, contained. Track gap 24.
export default function TrustedBySection() {
  return (
    <section aria-labelledby="trusted-by-heading" className="bg-background py-4 md:py-6">
      <h2 id="trusted-by-heading" className="sr-only">
        Trusted by
      </h2>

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
            <Image
              src={c.logo}
              alt={c.name}
              unoptimized
              loading="eager"
              draggable={false}
              className="h-auto max-h-12 w-auto max-w-40 object-contain select-none"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
