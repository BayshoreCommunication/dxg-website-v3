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
    bio: "With more than 26 years of producing conferences and convenings across the United States, Dani Johnson is an award-winning creative event producer. She leads DXG’s event operations. Her programs cover nonprofit, advocacy, wellness, and corporate audiences, from high-stakes national conferences to focused leadership gatherings.\n\nDani pairs strong logistics strategy with creative vision. She doesn’t stop at planning the event. She designs how attendees experience it, then builds the operational plan that delivers it, so the details hold up, and the program meets its goals. For you, that means a planning lead who knows the event is judged by its results, not by how busy everyone looked.",
    photo: daniJohnson,
    photoTop: 1,
  },
];

// "How we work" (client screenshot of the current DXG site): the five-step DXG Successful Process™
// on the left, the methodology it runs on to the right. Copy is the client's, word for word.
export type ProcessStepIcon = "trophy" | "route" | "clipboard" | "handshake" | "chart";

export const successSteps: { icon: ProcessStepIcon; copy: string }[] = [
  { icon: "trophy", copy: "Define what success looks like." },
  { icon: "route", copy: "Understanding the roadblocks that will stop you." },
  { icon: "clipboard", copy: "Outline a plan to achieve success." },
  { icon: "handshake", copy: "Commit to the resources." },
  { icon: "chart", copy: "Measure the result." },
];

export const methodology: { title: string; copy: string }[] = [
  { title: "Strategy & Planning", copy: "We align on your goals, audience, and event requirements." },
  { title: "Design & Budget Alignment", copy: "We build a plan that matches your vision and your budget." },
  { title: "Pre-Production", copy: "We coordinate logistics, vendors, timelines, and technical details." },
  { title: "On-Site Execution", copy: "Our team manages rehearsals, show flow, and live execution." },
  { title: "Post-Event Support", copy: "We deliver content, recap insights, and support future planning." },
];
