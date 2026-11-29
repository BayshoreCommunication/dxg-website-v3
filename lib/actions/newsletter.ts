"use server";

export type NewsletterState = {
  status: "idle" | "success" | "error";
  message: string;
  // Echoed back so the inputs keep their values after a failed submit.
  fields?: { email: string; consent: boolean };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function subscribeToNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "").trim();
  const consent = formData.get("consent") === "on";

  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address.", fields: { email, consent } };
  }
  if (!consent) {
    return { status: "error", message: "Please accept the Terms & Conditions.", fields: { email, consent } };
  }

  // TODO: send `email` to the newsletter provider (Mailchimp, HubSpot, etc.).
  // Until that is wired up, nothing is stored.

  return { status: "success", message: "Thanks — you're on the list." };
}
