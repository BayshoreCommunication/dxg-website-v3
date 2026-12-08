"use client";

import { useSearchParams } from "next/navigation";
import ContactForm from "@/component/contact/ContactForm";
import { CONTACT_TOPICS, type ContactTopic } from "@/lib/contact";

/** Reads ?topic=producer|proposal (from the site's CTA links) to pre-select the form's topic. */
export default function ContactFormWithTopic() {
  const raw = useSearchParams().get("topic") ?? "";
  const topic: ContactTopic = raw in CONTACT_TOPICS ? (raw as ContactTopic) : "producer";
  return <ContactForm key={topic} topic={topic} />;
}
