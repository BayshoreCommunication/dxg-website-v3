import type { StaticImageData } from "next/image";
import attendeeEngagement from "@/public/assets/capabilities/attendee-engagement.jpg";
import audiovisualProduction from "@/public/assets/capabilities/audiovisual-production.jpg";
import contentProduction from "@/public/assets/capabilities/event-content-production.jpg";
import creativeDesign from "@/public/assets/capabilities/event-creative-experience-design.jpg";
import productionManagement from "@/public/assets/capabilities/event-production-management.jpg";
import videography from "@/public/assets/capabilities/event-videography-photography.jpg";
import hybridVirtual from "@/public/assets/capabilities/hybrid-virtual-event-production.jpg";
import meetingPlanning from "@/public/assets/capabilities/meeting-planning-support.jpg";
import { serviceLinks } from "@/config/site";

export type Pillar = "Shape" | "Produce" | "Support";

export type ServiceIconName =
  | "sparkles"
  | "film"
  | "users"
  | "clipboard"
  | "monitor"
  | "globe"
  | "camera"
  | "calendar";

export type Service = {
  label: string;
  href: string;
  pillar: Pillar;
  icon: ServiceIconName;
  image: StaticImageData;
};

const service = (label: string, pillar: Pillar, icon: ServiceIconName, image: StaticImageData): Service => {
  const link = serviceLinks.find((s) => s.label === label);
  if (!link) throw new Error(`Unknown service: ${label}`);
  return { label, href: link.href, pillar, icon, image };
};

// Figma: Capabilities → "Services" grid (Service Card). Images exported at 3x (1104×1002).
export const services: Service[] = [
  service("Event Creative & Experience Design", "Shape", "sparkles", creativeDesign),
  service("Event Content Production", "Shape", "film", contentProduction),
  service("Attendee Engagement", "Shape", "users", attendeeEngagement),
  service("Event Production Management", "Produce", "clipboard", productionManagement),
  service("Audiovisual Production", "Produce", "monitor", audiovisualProduction),
  service("Hybrid & Virtual Event Production", "Produce", "globe", hybridVirtual),
  service("Event Videography & Photography", "Support", "camera", videography),
  service("Meeting Planning Support", "Support", "calendar", meetingPlanning),
];

// Copy from the Capabilities Brochure → FINAL VERSION → page 22 ("How we work"). The home
// "What we do" section reads the same lists, so both pages stay word-for-word with the brochure.
export const processSteps: { title: Pillar; copy: string }[] = [
  { title: "Shape", copy: "Guide what your event needs to say and how it should look and feel." },
  { title: "Produce", copy: "Plan it, build it, and call the show." },
  { title: "Support", copy: "Manage speakers and content, and capture the event so it lives on." },
];

export const outcomes = [
  { word: "Clarity.", copy: "Know what it says, looks like and costs before you commit." },
  { word: "Control.", copy: "The show runs the way we planned it." },
  { word: "Confidence.", copy: "Your speakers, team and attendees covered, start to finish." },
];
