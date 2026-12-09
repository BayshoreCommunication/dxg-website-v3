import Link from "next/link";
import Reveal from "@/component/motion/Reveal";
import Logo from "@/component/ui/Logo";
import SocialIcon from "@/component/ui/SocialIcon";
import { contactInfo, legalLinks, navLinks, serviceLinks, servicePagesLive, siteName, siteShortName, socialLinks } from "@/config/site";
import NewsletterForm from "./NewsletterForm";

const linkClass = "type-body-s lg:text-[0.9375rem] text-muted-foreground transition-colors hover:text-primary";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 type-footer-heading lg:text-[0.9375rem] text-primary">{children}</h2>;
}

export default function Footer() {
  return (
    <footer className="bg-background pt-12 pb-6 md:pt-16 md:pb-8">
      <div className="site-container">
        {/* Mobile: everything centred. md+: left-aligned columns. */}
        <div className="grid gap-10 text-center md:grid-cols-2 md:text-left lg:grid-cols-[1.4fr_1fr_0.75fr_1fr] lg:gap-10">
          {/* Brand + newsletter */}
          <Reveal className="mx-auto w-full max-w-sm md:mx-0">
            <Logo />
            <h2 className="mt-10 type-card-title-l lg:text-[1.375rem] text-foreground">Join Our Newsletter</h2>
            <p className="mt-5 mb-8 type-body-s lg:text-[0.9375rem] text-muted-foreground">
              Practical insights for meeting planners: tips, trends and strategies you can actually use.
            </p>
            <NewsletterForm />
          </Reveal>

          {/* Services */}
          <Reveal delay={0.08}>
            <nav aria-label="Services">
              <ColumnHeading>Services</ColumnHeading>
              <ul className="flex flex-col gap-4">
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={servicePagesLive ? l.href : "/capabilities"} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          {/* Why DXG */}
          <Reveal delay={0.16}>
            <nav aria-label={`Why ${siteShortName}`}>
              <ColumnHeading>Why {siteShortName}</ColumnHeading>
              <ul className="flex flex-col gap-4">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.24}>
            <ColumnHeading>Contact</ColumnHeading>
            <address className="flex flex-col gap-4 not-italic">
              <a href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {contactInfo.address}
              </a>
              <a href={contactInfo.phoneHref} className={linkClass}>
                {contactInfo.phone}
              </a>
              <a href={`mailto:${contactInfo.email}`} className={linkClass}>
                {contactInfo.email}
              </a>
            </address>

            <ul className="mt-7 flex items-center justify-center gap-3 md:justify-start">
              {socialLinks.map((s, i) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`flex size-10 items-center justify-center rounded-full border text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground ${
                      i === 0 ? "border-primary" : "border-chip-border"
                    }`}
                  >
                    <SocialIcon name={s.key} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-4 text-center type-body-s lg:text-[0.9375rem] text-muted-foreground md:mt-16 md:text-left md:flex-row md:items-center md:justify-between">
          <p>
            2026 {siteName} ({siteShortName}) © All Rights Reserved
          </p>
          <ul className="flex items-center gap-8">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
