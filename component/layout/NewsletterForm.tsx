"use client";

import Link from "next/link";
import { useActionState } from "react";
import { subscribeToNewsletter, type NewsletterState } from "@/lib/actions/newsletter";
import Button from "@/component/ui/Button";

const initialState: NewsletterState = { status: "idle", message: "" };

export default function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {/* Pill field with the Subscribe button sitting inside it */}
      <div className="relative mx-auto w-full max-w-[340px] md:mx-0">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.fields?.email}
          placeholder="Email address"
          aria-invalid={state.status === "error" || undefined}
          aria-describedby="newsletter-status"
          className="h-12 w-full rounded-full border border-input bg-transparent pl-5 pr-32 type-body-s lg:text-[0.9375rem] text-foreground placeholder:text-muted-foreground transition-colors hover:border-outline-button focus:border-primary focus:outline-none"
        />
        <Button
          type="submit"
          disabled={pending}
          variant="primary"
          size="xs"
          className="absolute! top-1/2 right-1.5 -translate-y-1/2"
        >
          {pending ? "Subscribing…" : "Subscribe"}
        </Button>
      </div>

      <label className="flex cursor-pointer items-center justify-center gap-3 type-body-s lg:text-[0.9375rem] text-muted-foreground md:justify-start">
        <span className="relative flex size-4 shrink-0">
          <input
            type="checkbox"
            name="consent"
            required
            defaultChecked={state.fields?.consent}
            className="peer size-4 cursor-pointer appearance-none rounded-[3px] border border-outline-button bg-transparent transition-colors hover:border-primary-border-hover checked:border-primary checked:bg-primary"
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
          I&apos;m accepting the{" "}
          <Link href="/terms-of-use" className="underline-offset-2 hover:text-primary hover:underline">
            Terms &amp; Conditions
          </Link>
          .
        </span>
      </label>

      <p
        id="newsletter-status"
        aria-live="polite"
        className={`-mt-2 min-h-5 type-body-s lg:text-[0.9375rem] ${state.status === "error" ? "text-destructive" : "text-primary"}`}
      >
        {state.message}
      </p>
    </form>
  );
}
