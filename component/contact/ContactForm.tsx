"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useActionState, useState } from "react";
import Button from "@/component/ui/Button";
import { sendContactMessage } from "@/lib/actions/contact";
import { ATTENDEE_RANGES, CONTACT_TOPICS, type ContactState, type ContactTopic } from "@/lib/contact";
import { duration, ease } from "@/lib/motion";

const initialState: ContactState = { status: "idle", message: "" };

const fieldBase =
  "w-full rounded-button border bg-background/60 px-4 type-body-m text-foreground transition-colors placeholder:text-muted-foreground/70 hover:border-outline-button focus:border-primary focus:outline-none";
const fieldBorder = (invalid: boolean) => (invalid ? "border-destructive" : "border-input");

function Field({
  id,
  label,
  optional,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 type-label-caps text-muted-foreground">
        {label}
        {optional && <span className="normal-case tracking-normal text-muted-foreground/70">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="type-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

// Contact form card: topic pills (pre-selected from ?topic=producer|proposal), contact details,
// event basics and a message. Submits to a server action; on success the card shows a thank-you.
export default function ContactForm({ topic: initialTopic = "producer" }: { topic?: ContactTopic }) {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  const [topic, setTopic] = useState<ContactTopic>(state.fields?.topic ?? initialTopic);
  const f = state.fields;
  const err = state.errors ?? {};
  const describedBy = (key: keyof typeof err) => (err[key] ? `contact-${key}-error` : undefined);

  return (
    <div className="relative isolate overflow-hidden rounded-feature border border-border bg-card bg-[linear-gradient(225deg,rgb(31_188_234/0.1),transparent_45%)] p-6 sm:p-8 lg:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {state.status === "success" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.base, ease: ease.outExpo }}
            role="status"
            className="flex min-h-[420px] flex-col items-center justify-center gap-6 text-center"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h3 className="type-case-title text-foreground">
              Thanks{f?.name ? `, ${f.name.split(" ")[0]}` : ""}. Your message is with our team.
            </h3>
            <p className="max-w-[440px] type-body-l text-muted-foreground">
              A producer will review your details and reach out to {f?.email || "you"}. Want to lock in a time now?
            </p>
            {state.message && <p className="type-caption text-muted-foreground">{state.message}</p>}
            <Button href="#book" variant="primary" size="lg" arrow className="px-8">
              Book a Call
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            action={formAction}
            noValidate
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: duration.fast, ease: ease.outExpo }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <h2 id="contact-form-heading" className="type-case-title text-foreground">
                Tell us about your event
              </h2>
              <p className="type-body-m text-muted-foreground">
                Fields marked optional can wait. We&apos;ll fill in the rest together.
              </p>
            </div>

            {/* Topic */}
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 type-label-caps text-muted-foreground">I&apos;d like to</legend>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(CONTACT_TOPICS) as ContactTopic[]).map((key) => {
                  const active = key === topic;
                  return (
                    <label
                      key={key}
                      className={`inline-flex h-[42px] cursor-pointer items-center rounded-full border px-[18px] type-button-s whitespace-nowrap transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-primary ${
                        active
                          ? "border-foreground bg-foreground text-background"
                          : "border-chip-border text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      <input
                        type="radio"
                        name="topic"
                        value={key}
                        checked={active}
                        onChange={() => setTopic(key)}
                        className="sr-only"
                      />
                      {CONTACT_TOPICS[key]}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="contact-name" label="Full name" error={err.name}>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  defaultValue={f?.name}
                  aria-invalid={!!err.name || undefined}
                  aria-describedby={describedBy("name")}
                  className={`h-12 ${fieldBase} ${fieldBorder(!!err.name)}`}
                />
              </Field>
              <Field id="contact-email" label="Email" error={err.email}>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  defaultValue={f?.email}
                  aria-invalid={!!err.email || undefined}
                  aria-describedby={describedBy("email")}
                  className={`h-12 ${fieldBase} ${fieldBorder(!!err.email)}`}
                />
              </Field>
              <Field id="contact-phone" label="Phone" optional error={err.phone}>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  defaultValue={f?.phone}
                  aria-invalid={!!err.phone || undefined}
                  aria-describedby={describedBy("phone")}
                  className={`h-12 ${fieldBase} ${fieldBorder(!!err.phone)}`}
                />
              </Field>
              <Field id="contact-organization" label="Organization" optional>
                <input
                  id="contact-organization"
                  name="organization"
                  autoComplete="organization"
                  defaultValue={f?.organization}
                  className={`h-12 ${fieldBase} ${fieldBorder(false)}`}
                />
              </Field>
              <Field id="contact-event-date" label="Event date" optional>
                <input
                  id="contact-event-date"
                  name="eventDate"
                  placeholder="e.g. October 2026"
                  defaultValue={f?.eventDate}
                  className={`h-12 ${fieldBase} ${fieldBorder(false)}`}
                />
              </Field>
              <Field id="contact-attendees" label="Expected attendees" optional>
                <div className="relative">
                  <select
                    id="contact-attendees"
                    name="attendees"
                    defaultValue={f?.attendees ?? ""}
                    className={`h-12 appearance-none pr-10 ${fieldBase} ${fieldBorder(false)}`}
                  >
                    <option value="">Select a range</option>
                    {ATTENDEE_RANGES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m4 6 4 4 4-4" />
                  </svg>
                </div>
              </Field>
              <Field id="contact-message" label="What does your event need to accomplish?" error={err.message} className="sm:col-span-2">
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  defaultValue={f?.message}
                  placeholder="Goals, audience, venue, program… whatever you know so far."
                  aria-invalid={!!err.message || undefined}
                  aria-describedby={describedBy("message")}
                  className={`resize-y py-3 ${fieldBase} ${fieldBorder(!!err.message)}`}
                />
              </Field>
            </div>

            {/* Spam trap: hidden from people, filled in by bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="flex cursor-pointer items-start gap-3 type-body-s text-muted-foreground">
                <span className="relative mt-0.5 flex size-4 shrink-0">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    defaultChecked={f?.consent}
                    aria-invalid={!!err.consent || undefined}
                    aria-describedby={describedBy("consent")}
                    className={`peer size-4 cursor-pointer appearance-none rounded-[3px] border bg-transparent transition-colors hover:border-primary-border-hover checked:border-primary checked:bg-primary ${
                      err.consent ? "border-destructive" : "border-outline-button"
                    }`}
                  />
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 m-auto size-3 text-primary-foreground opacity-0 transition-opacity peer-checked:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                </span>
                <span>
                  I understand that the information provided in this form will be used for communication with Digital
                  Xperience Group (DXG). See our{" "}
                  <Link href="/privacy-policy" className="text-foreground underline-offset-2 hover:text-primary hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {err.consent && (
                <p id="contact-consent-error" className="pl-7 type-caption text-destructive">
                  {err.consent}
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p aria-live="polite" className={`type-body-s ${state.status === "error" ? "text-destructive" : "text-muted-foreground"}`}>
                {state.status === "error" ? state.message : "No pressure. No pitch deck."}
              </p>
              <Button type="submit" disabled={pending} variant="primary" size="lg" arrow className="w-full px-8 sm:w-auto">
                {pending ? "Sending…" : "Send Message"}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
