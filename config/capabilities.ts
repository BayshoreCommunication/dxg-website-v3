import type { StaticImageData } from "next/image";
import attendeeEngagement from "@/public/assets/capabilities/attendee-engagement.jpg";
import audiovisualProduction from "@/public/assets/capabilities/audiovisual-production.jpg";
import contentProduction from "@/public/assets/capabilities/event-content-production.jpg";
import creativeDesign from "@/public/assets/capabilities/event-creative-experience-design.jpg";
import productionManagement from "@/public/assets/capabilities/event-production-management.jpg";
import videography from "@/public/assets/capabilities/event-videography-photography.jpg";
import hybridVirtual from "@/public/assets/capabilities/hybrid-virtual-event-production.jpg";
import meetingPlanning from "@/public/assets/capabilities/meeting-planning-support.jpg";
import clarityIcon from "@/public/assets/icons/clarity-cyan.svg";
import confidenceIcon from "@/public/assets/icons/confidence-cyan.svg";
import controlIcon from "@/public/assets/icons/control-cyan.svg";
import produceIcon from "@/public/assets/icons/produce-cyan.svg";
import shapeIcon from "@/public/assets/icons/shape-cyan.svg";
import supportIcon from "@/public/assets/icons/support-cyan.svg";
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
// Icons: DXG brand icon pack (Shape/Produce/Support, Clarity/Control/Confidence), Cyan on the
// dark background. Every colour is in public/assets/icons.
export const processSteps: { title: Pillar; copy: string; icon: StaticImageData }[] = [
  { title: "Shape", copy: "Guide what your event needs to say and how it should look and feel.", icon: shapeIcon },
  { title: "Produce", copy: "Plan it, build it, and call the show.", icon: produceIcon },
  { title: "Support", copy: "Manage speakers and content, and capture the event so it lives on.", icon: supportIcon },
];

export const outcomes: { word: string; copy: string; icon: StaticImageData }[] = [
  { word: "Clarity.", copy: "Know what it says, looks like and costs before you commit.", icon: clarityIcon },
  { word: "Control.", copy: "The show runs the way we planned it.", icon: controlIcon },
  { word: "Confidence.", copy: "Your speakers, team and attendees covered, start to finish.", icon: confidenceIcon },
];
