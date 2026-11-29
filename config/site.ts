export type NavLink = { label: string; href: string };

export const siteName = "Digital Xperience Group";

/**
 * Search-engine indexing switch. OFF by default (pre-launch / staging):
 * robots.txt disallows everything and every page gets `noindex, nofollow`.
 * At launch set SITE_INDEXING=true in the production environment and redeploy.
 */
export const allowIndexing = process.env.SITE_INDEXING === "true";
export const siteShortName = "DXG";

export const navLinks: NavLink[] = [
  { label: "Capabilities", href: "/capabilities" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insight", href: "/insight" },
  { label: "Contact", href: "/contact" },
];

export const serviceLinks: NavLink[] = [
  { label: "Event Production Management", href: "/capabilities/event-production-management" },
  { label: "Audiovisual Production", href: "/capabilities/audiovisual-production" },
  { label: "Hybrid & Virtual Event Production", href: "/capabilities/hybrid-virtual-event-production" },
  { label: "Attendee Engagement", href: "/capabilities/attendee-engagement" },
  { label: "Event Content Production", href: "/capabilities/event-content-production" },
  { label: "Event Creative & Experience Design", href: "/capabilities/event-creative-experience-design" },
  { label: "Event Videography & Photography", href: "/capabilities/event-videography-photography" },
  { label: "Meeting Planning Support", href: "/capabilities/meeting-planning-support" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms Of Use", href: "/terms-of-use" },
];

export const contactInfo = {
  address: "12824 Dupont Circle, Tampa, FL 33626",
  mapUrl: "https://maps.google.com/?q=12824+Dupont+Circle,+Tampa,+FL+33626",
  phone: "855.282.9394",
  phoneHref: "tel:+18552829394",
  email: "Info@dxg.agency",
};

export const ctaLinks = {
  contact: "/contact",
  proposal: "/contact?topic=proposal",
  producer: "/contact?topic=producer",
};

export type SocialKey = "linkedin" | "instagram" | "facebook" | "x";

export const socialLinks: { key: SocialKey; label: string; href: string }[] = [
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { key: "x", label: "X", href: "https://x.com/" },
];
