// Shared by the contact form (client) and its server action.

export const CONTACT_TOPICS = {
  producer: "Start a conversation",
  proposal: "Request a proposal",
  general: "General question",
} as const;

export type ContactTopic = keyof typeof CONTACT_TOPICS;

export const ATTENDEE_RANGES = ["Under 100", "100–250", "250–500", "500–1,000", "1,000+", "Not sure yet"];

/** Calendly event the old site embedded ("DXG Agency Insight Call", 30 min). */
export const CALENDLY_URL = "https://calendly.com/digitalxperiencegroup/dxgagency-insight-session";

export type ContactField = "name" | "email" | "phone" | "message" | "consent";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<ContactField, string>>;
  // Echoed back so the inputs keep their values after a failed submit.
  fields?: {
    topic: ContactTopic;
    name: string;
    email: string;
    phone: string;
    organization: string;
    eventDate: string;
    attendees: string;
    message: string;
    consent: boolean;
  };
};
