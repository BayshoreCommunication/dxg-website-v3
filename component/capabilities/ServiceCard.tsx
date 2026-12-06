import Image from "next/image";
import Link from "next/link";
import ServiceIcon from "@/component/capabilities/ServiceIcon";
import type { Service } from "@/config/capabilities";
import { ctaLinks } from "@/config/site";

const cardShape = "group relative isolate flex aspect-[368/334] flex-col overflow-hidden rounded-card p-6 lg:p-8";

/** Diagonal ↗ arrow used on the cards */
function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 11L11 5M6 5h5v5" />
    </svg>
  );
}

// Figma component "Service Card": 368×334, radius 20, padding 32.
// Photo fill + bottom gradient, 44px icon tile (primary 8% fill, white 10% stroke, radius 12),
// pillar eyebrow + Card Title L at the bottom.
export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={service.href} className={`${cardShape} border border-border bg-card`}>
      <Image
        src={service.image}
        alt=""
        fill
        placeholder="blur"
        quality={90}
        sizes="(min-width: 1920px) 464px, (min-width: 1280px) 384px, (min-width: 1024px) 304px, (min-width: 640px) 50vw, 100vw"
        className="-z-20 object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/55 via-40% to-background/5"
      />
      {/* hover ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-card border border-transparent transition-colors duration-300 group-hover:border-primary-border-hover"
      />

      <div className="flex items-start justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-primary/8 text-primary backdrop-blur-md">
          <ServiceIcon name={service.icon} />
        </span>
        <span className="flex size-9 items-center justify-center rounded-full text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight />
        </span>
      </div>

      <div className="mt-auto flex flex-col gap-2">
        <p className="type-eyebrow text-primary">{service.pillar}</p>
        <h3 className="max-w-[16ch] type-card-title-l text-foreground">{service.label}</h3>
      </div>
    </Link>
  );
}

// Figma: 9th grid cell — cyan card, chat icon tile, ↗ arrow, "Not sure which you need?" prompt.
export function ServiceHelpCard() {
  return (
    <Link
      href={ctaLinks.contact}
      className={`${cardShape} bg-primary text-primary-foreground transition-colors duration-300 hover:bg-primary-hover`}
    >
      <div className="flex items-start justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary-foreground/10">
          <ServiceIcon name="message" />
        </span>
        <ArrowUpRight className="size-5" />
      </div>
      <p className="mt-auto max-w-[16ch] type-card-title-l">Not sure which you need? Let&apos;s have a conversation.</p>
    </Link>
  );
}
