import type { Metadata } from "next";
import BookingSection from "@/component/contact/BookingSection";
import ContactHero from "@/component/contact/ContactHero";
import ContactSection from "@/component/contact/ContactSection";

const description =
  "Talk to a DXG producer about your next conference, general session or hybrid event. Send us a message, book a call, or reach us by phone or email.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | DXG", description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSection />
      <BookingSection />
    </>
  );
}
