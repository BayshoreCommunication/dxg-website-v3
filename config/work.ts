import type { StaticImageData } from "next/image";
import { caseStudies } from "@/config/case-studies";
import type { Pillar } from "@/config/capabilities";
import aviSpl from "@/public/assets/work/avi-spl.jpg";
import bit from "@/public/assets/work/blacks-in-technology.jpg";
import forte from "@/public/assets/work/forte-2025.jpg";
import gma from "@/public/assets/work/georgia-municipal-association.jpg";
import gih from "@/public/assets/work/grantmakers-in-health.jpg";
import hennessy from "@/public/assets/work/hennessy-2024.jpg";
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

// Row 3 services (client sheet): every card shares Shape + Produce; the first adds Support.
const shape: WorkServices[number] = { pillar: "Shape", items: ["Event Creative & Experience Design"] };
const produce: WorkServices[number] = {
  pillar: "Produce",
  items: ["Event Production Management", "Audiovisual Production"],
};

// Figma "DXG Figma" → Capabilities Brochure → FINAL VERSION, pages 34–39 (brochure pages 14–19,
// "Event Showcase"): content and main photo for the first six cards. Row 3 (the last three) comes
// from the client's sheet; nine cards in all (client).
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
    slug: "womens-conference-of-florida-tampa",
    category: "non-profit",
    title: "Women's Conference of Florida",
    attendees: "1,200+",
    location: "Tampa, FL",
    services: [
      shape,
      produce,
      { pillar: "Support", items: ["Event Videography"] },
    ],
    // Women's Conference of Florida stage (client: "already in place")
    image: caseStudies.aviSpl.image,
  },
  {
    slug: "corporate-sales-event-orlando",
    category: "corporate",
    title: "Corporate Sales Event",
    attendees: "600+",
    location: "Orlando, FL",
    services: [shape, produce],
    image: forte,
  },
  {
    slug: "distributor-partner-meeting-tampa",
    category: "corporate",
    title: "Distributor Partner Meeting",
    attendees: "200+",
    location: "Tampa, FL",
    services: [shape, produce],
    image: hennessy,
  },
];
