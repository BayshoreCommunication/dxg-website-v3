import type { StaticImageData } from "next/image";
import aceJohnson from "@/public/assets/about/ace-johnson.jpg";
import adamZavodny from "@/public/assets/about/adam-zavodny.jpg";
import daniJohnson from "@/public/assets/about/dani-johnson.jpg";
import ericBranch from "@/public/assets/about/eric-branch.jpg";
import jenniferJohnson from "@/public/assets/about/jennifer-johnson.jpg";
import suleyUsman from "@/public/assets/about/suley-usman.jpg";

// Same figures as the home Text Build stats. `prefix` stays static; `value` counts up.
export const teamStats: { prefix?: string; value: number; label: string }[] = [
  { value: 5000, label: "Completed events" },
  { value: 300, label: "Combined years experience" },
  { prefix: "50–", value: 10000, label: "Project size (attendees)" },
];

// Figma: About → "Our Leadership Team"
// Six cards per client, in the client's order (Ace, Adam, Suley, Jennifer, Eric, Dani).
// `photoTop`: how far (as % of the frame height) the portrait sits from the top of its frame. The
// source photos crop the head at different heights, so each gets its own value; together they give
// every head the same ~12px of room above it. Negative pulls a photo up when it already has headroom.
export const leaders: { name: string; role: string; bio: string; photo?: StaticImageData; photoTop?: number }[] = [
  {
    name: "Ace Johnson",
    role: "Founder & Chief Xperience Officer",
    bio: "Wallace “Ace” Johnson, CTS, founded DXG after 25+ years in live event production, on both the hotel in-house AV side and the independent side. That perspective helps planners understand their options, from venue AV contracts to outside production, and make the call that fits their event. A former AVIXA Board member, Ace built DXG to work as an extension of the planner’s team.",
    photo: aceJohnson,
    photoTop: 5.3,
  },
  {
    name: "Adam Zavodny",
    role: "VP, Technology",
    bio: "Adam Zavodny, VP of Technology, brings 20+ years of experience across broadcast, hotel in-house AV, and independent production. His broadcast background shapes how DXG builds hybrid, streamed, and recorded sessions, while his venue experience keeps each system practical for the room it’s in. Adam leads the technology behind DXG’s shows, from system design to show-day signal flow.",
    photo: adamZavodny,
    photoTop: -0.5,
  },
  {
    name: "Suley Usman",
    role: "VP, Customer & Engaged Xperiences",
    bio: "Suley Usman, VP of Customer & Engaged Xperiences, brings three decades in communications, spanning staging and production, systems integration, unified communications, and hospitality technology. He designs live, virtual, and hybrid engagement around one question: what will attendees remember once they’re back at work? Rather than chasing in-the-moment spectacle, Suley builds engagement around the content attendees need to take home with them.",
    photo: suleyUsman,
    photoTop: 6.4,
  },
  {
    name: "Jennifer Johnson",
    role: "Chief of Staff",
    bio: "Jennifer Johnson, Chief of Staff, brings 15+ years in the audiovisual industry across account management, marketing and communications, and project management. She runs DXG’s internal operations, including accounting, HR, logistics, and administration, so the production team has the resources and structure it needs going into each show. For planners, Jennifer handles the business side of working with DXG, from contracts and invoicing to scheduling and logistics.",
    photo: jenniferJohnson,
    photoTop: 8,
  },
  {
    name: "Eric Branch",
    role: "Creative Director & Producer",
    bio: "Eric Branch, Creative Director & Producer, brings 20+ years in event production, including productions for four U.S. Presidents. He works across filmmaking, audio engineering, lighting, animation, 3D modeling, and staging, so the creative concept and the technical plan come from the same place. Years on the sales side also give Eric a clear read on what planners weigh when choosing a production partner.",
    photo: ericBranch,
    photoTop: -4.6,
  },
  {
    name: "Dani Johnson",
    role: "VP of Event Operations",
    bio: "Dani Johnson, VP of Event Operations, is an award-winning producer with 26+ years of conferences for nonprofit, advocacy, wellness, and corporate audiences. She pairs logistics strategy with creative vision, designing how attendees experience an event, then building the operational plan that delivers it. For planners, that means a lead who measures the event by its results, not by how busy everyone looked.",
    photo: daniJohnson,
    photoTop: 1,
  },
];

// About → "How we work". This is the client-approved five-stage process used in the
// horizontal desktop timeline and its vertical mobile counterpart.
export type ProcessStepIcon = "target" | "compass" | "clipboard" | "headset" | "chart";

export const methodology: { title: string; copy: string; icon: ProcessStepIcon }[] = [
  {
    title: "Strategy and planning",
    copy: "We align on your goals, your audience, and the message your event needs to deliver.",
    icon: "target",
  },
  {
    title: "Design and budget alignment",
    copy: "We design a production that fits your vision and your budget.",
    icon: "compass",
  },
  {
    title: "Pre-production",
    copy: "We build your run of show and production schedule with you, then manage vendors, venue logistics, and technical details.",
    icon: "clipboard",
  },
  {
    title: "On-site execution",
    copy: "Our team runs rehearsals, manages show flow, and calls the show.",
    icon: "headset",
  },
  {
    title: "Post-event support",
    copy: "We deliver your event content and a recap that sets up next year’s planning.",
    icon: "chart",
  },
];
