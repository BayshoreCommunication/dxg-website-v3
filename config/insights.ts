import type { StaticImageData } from "next/image";
// Placeholder cover until the client sends the "Coming soon" podcast artwork.
import podcastCover from "@/public/assets/case-studies/sepc-nashville-2026.jpg";

/**
 * Home "Insights" podcast slot. The podcast hasn't launched, so the card is a single
 * "Coming soon" cover that invites people to subscribe (client request).
 * TODO: point `subscribeHref` at the podcast site once it is live; until then it jumps to
 * the newsletter sign-up in the footer.
 */
export const podcast: { cover: StaticImageData; subscribeHref: string } = {
  cover: podcastCover,
  subscribeHref: "#newsletter-email",
};

/** Number of blog posts shown beside the podcast card on the home page ("All" tab). */
export const HOME_BLOG_COUNT = 2;

/** Number of blog posts shown under the home page "Blog" tab (one full row). */
export const HOME_BLOG_TAB_COUNT = 3;

/**
 * Local covers that replace a post's CMS image, keyed by post slug. Use for posts whose CMS
 * image the client has replaced but not yet uploaded to the dashboard.
 */
export const insightCoverOverrides: Record<string, { src: string; alt: string }> = {
  "from-load-in-to-load-out-the-full-lifecycle-of-a-professional-event-production": {
    src: "/assets/insights/load-in-to-load-out.png",
    alt: "Crew loading in staging and truss beside a live festival stage and crowd",
  },
};
