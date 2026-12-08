import Reveal from "@/component/motion/Reveal";
import SocialIcon from "@/component/ui/SocialIcon";
import { contactInfo, socialLinks } from "@/config/site";

const steps = [
  { title: "We read your brief", copy: "A producer reviews your goals, audience and program before anything is quoted." },
  { title: "A working session", copy: "We walk through what your event needs to accomplish and how we'd produce it." },
  { title: "A clear proposal", copy: "Built around your goals, with each line explained." },
];

function Icon({ d }: { d: string }) {
  return (
    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-icon-tile bg-icon-tile text-primary">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

const icons = {
  phone: "M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  pin: "M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
};

// Right column next to the form: direct contact options, "what happens next" and socials.
export default function ContactDetails() {
  const rows = [
    { icon: icons.phone, label: "Call us", value: contactInfo.phone, href: contactInfo.phoneHref },
    { icon: icons.mail, label: "Email us", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: icons.pin, label: "Visit us", value: contactInfo.address, href: contactInfo.mapUrl, external: true },
  ];

  return (
    <div className="flex flex-col gap-10">
      <Reveal className="flex flex-col gap-5">
        <p className="type-eyebrow text-primary">Prefer to talk?</p>
        <ul className="flex flex-col gap-3">
          {rows.map((r) => (
            <li key={r.label}>
              <a
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-card border border-border bg-card p-4 transition-colors duration-300 hover:border-primary-border-hover"
              >
                <Icon d={r.icon} />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="type-label-caps text-muted-foreground">{r.label}</span>
                  <span className="type-card-title-m break-words text-foreground transition-colors group-hover:text-primary">
                    {r.value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1} className="flex flex-col gap-5">
        <p className="type-eyebrow text-primary">What happens next</p>
        <ol className="flex flex-col">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute top-9 bottom-0 left-[15px] w-px bg-border" />
              )}
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/50 type-service-number text-primary tabular-nums">
                {i + 1}
              </span>
              <span className="flex flex-col gap-1 pt-1">
                <span className="type-card-title-m text-foreground">{s.title}</span>
                <span className="type-body-s text-muted-foreground">{s.copy}</span>
              </span>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={0.15} className="flex flex-col gap-4">
        <p className="type-footer-heading text-muted-foreground">Follow DXG</p>
        <ul className="flex gap-2">
          {socialLinks.map((s) => (
            <li key={s.key}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex size-10 items-center justify-center rounded-full border border-chip-border text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                <SocialIcon name={s.key} />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
