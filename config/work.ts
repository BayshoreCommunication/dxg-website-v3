import type { StaticImageData } from "next/image";
import { caseStudies } from "@/config/case-studies";
import { services as allServices, type Pillar } from "@/config/capabilities";
import aviSpl from "@/public/assets/work/avi-spl.jpg";
import bit from "@/public/assets/work/blacks-in-technology.jpg";
import gma from "@/public/assets/work/georgia-municipal-association.jpg";
import gih from "@/public/assets/work/grantmakers-in-health.jpg";
import sepc from "@/public/assets/work/sepc.jpg";
import shriners from "@/public/assets/work/shriners.jpg";

export type WorkCategory = "corporate" | "association" | "medical" | "non-profit" | "education";

// Figma: Work → Filter Bar (order as designed).
export const workCategories: { id: WorkCategory; label: string }[] = [
  { id: "corporate", label: "Corporate" },
  { id: "association", label: "Association" },
  { id: "medical", label: "Medical" },
  { id: "non-profit", label: "Non-Profit" },
  { id: "education", label: "Education" },
];

export type WorkServices = { pillar: Pillar; items: string[] }[];

export type WorkShowcase = {
  slug: string;
  category: WorkCategory;
  title: string;
  /** "850+", as the brochure prints it */
  attendees: string;
  location: string;
  /** "4 Days" (brochure) */
  duration?: string;
  /** "General session & 14 breakouts" (brochure) */
  format?: string;
  /** "Services Delivered", grouped by pillar as in the brochure */
  services: WorkServices;
  image: StaticImageData;
};

/** One service, filed under its pillar (for the placeholder cards that list a single service). */
const placeholderServices = (label: string): WorkServices => {
  const service = allServices.find((s) => s.label === label);
  if (!service) throw new Error(`Unknown service: ${label}`);
  return [{ pillar: service.pillar, items: [label] }];
};

// Placeholder photos for the cards the client hasn't sent yet (the six home case-study images).
const img = {
  a: caseStudies.aviSpl.image,
  b: caseStudies.bitcoin.image,
  c: caseStudies.sepc.image,
  d: caseStudies.gma.image,
  e: caseStudies.gih.image,
  f: caseStudies.shriners.image,
};

// Figma "DXG Figma" → Capabilities Brochure → FINAL VERSION, pages 34–39 (brochure pages 14–19,
// "Event Showcase"): content and main photo for the first six cards. The other six are placeholders
// until the client sends six more showcases.
export const workShowcases: WorkShowcase[] = [
  {
    slug: "avi-spl-orlando",
    category: "corporate",
    title: "AVI-SPL",
    attendees: "850+",
    location: "Orlando, FL",
    duration: "4 Days",
    format: "General session & 14 breakouts",
    services: [
      { pillar: "Shape", items: ["Event Creative & Experience Design"] },
      {
        pillar: "Produce",
        items: ["Event Production Management", "Audiovisual Production", "Hybrid & Virtual Event Production"],
      },
      { pillar: "Support", items: ["Event Videography"] },
    ],
    image: aviSpl,
  },
  {
    slug: "sepc-nashville",
    category: "association",
    title: "SEPC",
    attendees: "1,200+",
    location: "Nashville, TN",
    duration: "3 Days",
    format: "General session & 6 breakouts",
    services: [
      { pillar: "Shape", items: ["Event Creative & Experience Design", "Event Content Production"] },
      {
        pillar: "Produce",
        items: ["Event Production Management", "Audiovisual Production", "Hybrid & Virtual Event Production"],
      },
      { pillar: "Support", items: ["Event Videography"] },
    ],
    image: sepc,
  },
  {
    slug: "grantmakers-in-health-baltimore",
    category: "non-profit",
    title: "Grantmakers In Health",
    attendees: "1,000+",
    location: "Baltimore, MD",
    duration: "4 Days",
    format: "General session & 14 breakouts",
    services: [
      { pillar: "Shape", items: ["Event Creative & Experience Design", "Event Content Production"] },
      {
        pillar: "Produce",
        items: ["Event Production Management", "Audiovisual Production", "Hybrid & Virtual Event Production"],
      },
      { pillar: "Support", items: ["Event Videography & Photography", "Meeting Planning Support"] },
    ],
    image: gih,
  },
  {
    slug: "blacks-in-technology-foundation-orlando",
    category: "non-profit",
    title: "Blacks In Technology Foundation",
    attendees: "1,200",
    location: "Orlando, FL",
    duration: "4 Days",
    format: "General session & 8 breakouts",
    services: [
      { pillar: "Shape", items: ["Event Creative & Experience Design", "Event Content Production"] },
      {
        pillar: "Produce",
        items: ["Event Production Management", "Audiovisual Production", "Hybrid & Virtual Event Production"],
      },
      { pillar: "Support", items: ["Event Videography & Photography"] },
    ],
    image: bit,
  },
  {
    slug: "aeaonms-new-orleans",
    category: "association",
    title: "A.E.A.O.N.M.S.",
    attendees: "6,500",
    location: "New Orleans, LA",
    duration: "5 Days",
    format: "General session",
    services: [
      { pillar: "Shape", items: ["Event Creative & Experience Design", "Event Content Production"] },
      {
        pillar: "Produce",
        items: ["Event Production Management", "Audiovisual Production", "Hybrid & Virtual Event Production"],
      },
    ],
    image: shriners,
  },
  {
    slug: "georgia-municipal-association-savannah",
    category: "association",
    title: "Georgia Municipal Association",
    attendees: "1,200",
    location: "Savannah, GA",
    duration: "5 Days",
    format: "General session & 25+ breakouts",
    services: [
      { pillar: "Shape", items: ["Event Creative & Experience Design", "Event Content Production"] },
      {
        pillar: "Produce",
        items: ["Event Production Management", "Audiovisual Production", "Hybrid & Virtual Event Production"],
      },
      { pillar: "Support", items: ["Event Videography"] },
    ],
    image: gma,
  },
  {
    slug: "general-session-sarasota",
    category: "non-profit",
    title: "General Session",
    attendees: "400",
    location: "Sarasota, FL",
    services: placeholderServices("Audiovisual Production"),
    image: img.a,
  },
  {
    slug: "general-session-oxon-hill",
    category: "corporate",
    title: "General Session",
    attendees: "700",
    location: "Oxon Hill, MD",
    services: placeholderServices("Event Creative & Experience Design"),
    image: img.b,
  },
  {
    slug: "general-session-orlando",
    category: "corporate",
    title: "General Session",
    attendees: "500",
    location: "Orlando, FL",
    services: placeholderServices("Attendee Engagement"),
    image: img.c,
  },
  {
    slug: "general-session-8-breakout-rooms-grapevine",
    category: "corporate",
    title: "General Session / 8 Breakout Rooms",
    attendees: "450",
    location: "Grapevine, TX",
    services: placeholderServices("Event Content Production"),
    image: img.d,
  },
  {
    slug: "general-session-12-breakout-rooms-orlando",
    category: "corporate",
    title: "General Session / 12 Breakout Rooms",
    attendees: "1,000",
    location: "Orlando, FL",
    services: placeholderServices("Audiovisual Production"),
    image: img.e,
  },
  {
    slug: "general-session-12-breakout-rooms-washington",
    category: "corporate",
    title: "General Session / 12 Breakout Rooms",
    attendees: "1,200",
    location: "Washington, DC",
    services: placeholderServices("Hybrid & Virtual Event Production"),
    image: img.f,
  },
];
