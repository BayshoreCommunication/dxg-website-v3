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

export const processSteps: { title: Pillar; copy: string }[] = [
  { title: "Shape", copy: "Decide what the event needs to say and how it should feel." },
  { title: "Produce", copy: "Plan it, build it and call the show." },
  { title: "Support", copy: "Keep speakers, content and your team covered before, during and after." },
];

export const outcomes = [
  { word: "Clarity.", copy: "You know what it says, how it looks and what it costs before you commit." },
  { word: "Control.", copy: "One producer owns the show, with no handoffs." },
  { word: "Confidence.", copy: "Your whole team is covered, start to finish." },
];
