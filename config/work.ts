import type { StaticImageData } from "next/image";
import { caseStudies } from "@/config/case-studies";

export type WorkCategory = "corporate" | "association" | "medical" | "non-profit" | "education";

// Figma: Work → Filter Bar (order as designed).
export const workCategories: { id: WorkCategory; label: string }[] = [
  { id: "corporate", label: "Corporate" },
  { id: "association", label: "Association" },
  { id: "medical", label: "Medical" },
  { id: "non-profit", label: "Non-Profit" },
  { id: "education", label: "Education" },
];

export type WorkShowcase = {
  slug: string;
  category: WorkCategory;
  title: string;
  attendees: number;
  location: string;
  services: string;
  image: StaticImageData;
};

// Figma: Work → Case Study Grid (12 Work Cards). The design reuses the six home
// case-study photos (already exported at high resolution), so those are shared here.
const img = {
  a: caseStudies.aviSpl.image,
  b: caseStudies.bitcoin.image,
  c: caseStudies.sepc.image,
  d: caseStudies.gma.image,
  e: caseStudies.gih.image,
  f: caseStudies.shriners.image,
};

export const workShowcases: WorkShowcase[] = [
  {
    slug: "national-association-conference-new-orleans",
    category: "association",
    title: "National Association Conference",
    attendees: 6500,
    location: "New Orleans, LA",
    services: "Attendee Engagement",
    image: img.a,
  },
  {
    slug: "general-session-8-breakout-rooms-las-vegas",
    category: "corporate",
    title: "General Session / 8 Breakout Rooms",
    attendees: 700,
    location: "Las Vegas, NV",
    services: "Hybrid & Virtual Event Production",
    image: img.b,
  },
  {
    slug: "general-session-tampa",
    category: "corporate",
    title: "General Session",
    attendees: 500,
    location: "Tampa, FL",
    services: "Event Content Production",
    image: img.c,
  },
  {
    slug: "general-session-charlotte",
    category: "non-profit",
    title: "General Session",
    attendees: 300,
    location: "Charlotte, NC",
    services: "Meeting Planning Support",
    image: img.d,
  },
  {
    slug: "general-session-10-breakout-rooms-orlando",
    category: "corporate",
    title: "General Session / 10 Breakout Rooms",
    attendees: 700,
    location: "Orlando, FL",
    services: "Event Production Management",
    image: img.e,
  },
  {
    slug: "outdoor-concert-tampa",
    category: "corporate",
    title: "Outdoor Concert",
    attendees: 600,
    location: "Tampa, FL",
    services: "Event Videography & Photography",
    image: img.f,
  },
  {
    slug: "general-session-sarasota",
    category: "non-profit",
    title: "General Session",
    attendees: 400,
    location: "Sarasota, FL",
    services: "Audiovisual Production",
    image: img.a,
  },
  {
    slug: "general-session-oxon-hill",
    category: "corporate",
    title: "General Session",
    attendees: 700,
    location: "Oxon Hill, MD",
    services: "Event Creative & Experience Design",
    image: img.b,
  },
  {
    slug: "general-session-orlando",
    category: "corporate",
    title: "General Session",
    attendees: 500,
    location: "Orlando, FL",
    services: "Attendee Engagement",
    image: img.c,
  },
  {
    slug: "general-session-8-breakout-rooms-grapevine",
    category: "corporate",
    title: "General Session / 8 Breakout Rooms",
    attendees: 450,
    location: "Grapevine, TX",
    services: "Event Content Production",
    image: img.d,
  },
  {
    slug: "general-session-12-breakout-rooms-orlando",
    category: "corporate",
    title: "General Session / 12 Breakout Rooms",
    attendees: 1000,
    location: "Orlando, FL",
    services: "Audiovisual Production",
    image: img.e,
  },
  {
    slug: "general-session-12-breakout-rooms-washington",
    category: "corporate",
    title: "General Session / 12 Breakout Rooms",
    attendees: 1200,
    location: "Washington, DC",
    services: "Hybrid & Virtual Event Production",
    image: img.f,
  },
];
