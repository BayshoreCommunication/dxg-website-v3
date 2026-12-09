import type { StaticImageData } from "next/image";
import aceJohnson from "@/public/assets/about/ace-johnson.jpg";
import adamZavodny from "@/public/assets/about/adam-zavodny.jpg";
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
// Six cards per client, in the client's order (Ace, Adam, Suley, Jennifer, Eric). The sixth is a
// placeholder until the client sends the details.
export const leaders: { name: string; role: string; bio: string; photo?: StaticImageData }[] = [
  {
    name: "Ace Johnson",
    role: "Founder & Chief Xperience Officer",
    bio: "Wallace “Ace” Johnson, CTS, founded DXG after 25+ years in live event production, on both the hotel in-house AV side and the independent side. That perspective helps planners understand their options, from venue AV contracts to outside production, and make the call that fits their event. A former AVIXA Board member, Ace built DXG to work as an extension of the planner’s team.",
    photo: aceJohnson,
  },
  {
    name: "Adam Zavodny",
    role: "VP, Technology",
    bio: "Adam Zavodny, VP of Technology, brings 20+ years of experience across broadcast, hotel in-house AV, and independent production. His broadcast background shapes how DXG builds hybrid, streamed, and recorded sessions, while his venue experience keeps each system practical for the room it’s in. Adam leads the technology behind DXG’s shows, from system design to show-day signal flow.",
    photo: adamZavodny,
  },
  {
    name: "Suley Usman",
    role: "VP, Audience Engagement",
    bio: "Suley Usman, VP of Audience Engagement, brings three decades in communications, spanning staging and production, systems integration, unified communications, and hospitality technology. He designs live, virtual, and hybrid engagement around one question: what will attendees remember once they’re back at work? Rather than chasing in-the-moment spectacle, Suley builds engagement around the content attendees need to take home with them.",
    photo: suleyUsman,
  },
  {
    name: "Jennifer Johnson",
    role: "Chief of Staff",
    bio: "Jennifer Johnson, Chief of Staff, brings 15+ years in the audiovisual industry across account management, marketing and communications, and project management. She runs DXG’s internal operations, including accounting, HR, logistics, and administration, so the production team has the resources and structure it needs going into each show. For planners, Jennifer handles the business side of working with DXG, from contracts and invoicing to scheduling and logistics.",
    photo: jenniferJohnson,
  },
  {
    name: "Eric Branch",
    role: "Creative Director & Producer",
    bio: "Eric Branch, Creative Director & Producer, brings 20+ years in event production, including productions for four U.S. Presidents. He works across filmmaking, audio engineering, lighting, animation, 3D modeling, and staging, so the creative concept and the technical plan come from the same place. Years on the sales side also give Eric a clear read on what planners weigh when choosing a production partner.",
    photo: ericBranch,
  },
  {
    name: "Team Member",
    role: "Title to come",
    bio: "Profile coming soon.",
  },
];
