import { Suspense } from "react";
import ContactDetails from "@/component/contact/ContactDetails";
import ContactForm from "@/component/contact/ContactForm";
import ContactFormWithTopic from "@/component/contact/ContactFormWithTopic";
import Reveal from "@/component/motion/Reveal";

// Form card (left, wider) beside direct contact options and "what happens next" (right).
export default function ContactSection() {
  return (
    <section id="message" aria-labelledby="contact-form-heading" className="scroll-mt-24 bg-background pt-4 md:pt-6">
      <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
        <Reveal delay={0.2} y={32}>
          {/* The topic comes from the URL; until it's read, the form shows with the default topic. */}
          <Suspense fallback={<ContactForm />}>
            <ContactFormWithTopic />
          </Suspense>
        </Reveal>
        <ContactDetails />
      </div>
    </section>
  );
}
