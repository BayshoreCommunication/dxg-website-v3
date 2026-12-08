"use server";

import { contactInfo } from "@/config/site";
import { CONTACT_TOPICS, type ContactField, type ContactState, type ContactTopic } from "@/lib/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,20}$/;

const text = (formData: FormData, key: string, max = 200) =>
  String(formData.get(key) ?? "")
    .trim()
    .slice(0, max);

/**
 * Contact form → EmailJS (the service the old dxg.agency form used), sent from the server so
 * no keys reach the browser. Set in the environment:
 *   EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY
 * and in EmailJS → Account → Security, allow "API access from non-browser environments".
 * The template receives name, number, email and message (same names as the old form) plus
 * topic, organization, event_date and attendees; `message` also lists those details.
 */
export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const topicRaw = text(formData, "topic", 20);
  const topic: ContactTopic = topicRaw in CONTACT_TOPICS ? (topicRaw as ContactTopic) : "general";
  const fields = {
    topic,
    name: text(formData, "name", 120),
    email: text(formData, "email", 160),
    phone: text(formData, "phone", 30),
    organization: text(formData, "organization", 160),
    eventDate: text(formData, "eventDate", 80),
    attendees: text(formData, "attendees", 40),
    message: text(formData, "message", 5000),
    consent: formData.get("consent") === "on",
  };

  // Spam trap: a field people can't see. Pretend it worked.
  if (text(formData, "website")) return { status: "success", message: "", fields };

  const errors: Partial<Record<ContactField, string>> = {};
  if (fields.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(fields.email)) errors.email = "Please enter a valid email address.";
  if (fields.phone && !PHONE_RE.test(fields.phone)) errors.phone = "Please enter a valid phone number.";
  if (fields.message.length < 10) errors.message = "Tell us a little about your event (at least 10 characters).";
  if (!fields.consent) errors.consent = "Please confirm so we can reply to you.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, fields };
  }

  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY } = process.env;

  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    // Not configured yet. Never pretend a real visitor's message was delivered.
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] EmailJS not configured; message not sent:", fields);
      return { status: "success", message: "Development mode: the message was logged, not sent.", fields };
    }
    console.error("[contact] EmailJS environment variables are missing.");
    return {
      status: "error",
      message: `Our form is offline for a moment. Please email us at ${contactInfo.email} or call ${contactInfo.phone}.`,
      fields,
    };
  }

  const details = [
    `Topic: ${CONTACT_TOPICS[topic]}`,
    fields.organization && `Organization: ${fields.organization}`,
    fields.eventDate && `Event date: ${fields.eventDate}`,
    fields.attendees && `Expected attendees: ${fields.attendees}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "content-type": "application/json" },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        accessToken: EMAILJS_PRIVATE_KEY,
        template_params: {
          name: fields.name,
          number: fields.phone,
          email: fields.email,
          reply_to: fields.email,
          message: `${details}\n\n${fields.message}`,
          topic: CONTACT_TOPICS[topic],
          organization: fields.organization,
          event_date: fields.eventDate,
          attendees: fields.attendees,
        },
      }),
    });
    if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text()}`);
  } catch (error) {
    console.error("[contact] Sending failed:", error);
    return {
      status: "error",
      message: `We couldn't send your message. Please try again, or email us at ${contactInfo.email}.`,
      fields,
    };
  }

  return { status: "success", message: "", fields };
}
