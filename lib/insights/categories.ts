import { INSIGHT_CATEGORIES, type InsightCategoryId } from "@/lib/insights/shared";

/**
 * Files each post under one DXG service from its title (the CMS categories are too loose:
 * "event management" / "event plan" cover most posts). Rules run top to bottom and the first
 * match wins, so the more specific topics come first; anything left is planning support.
 * New posts are filed automatically; a post that lands in the wrong place goes in OVERRIDES.
 */
const RULES: [InsightCategoryId, RegExp][] = [
  ["attendee-engagement", /\b(audience|attendee) engagement\b|\binclusive\b|\baccessibility\b|\bsocial media\b/i],
  ["hybrid-virtual-event-production", /\b(virtual|hybrid|event platforms?|platforms?)\b/i],
  ["event-videography-photography", /\b(photo\w*|video\w*|drone|camera|candid|capturing)\b/i],
  ["event-content-production", /\b(content|storytelling|story|speaker)\b/i],
  [
    "event-creative-experience-design",
    /\b(design\w*|graphics?|animation\w*|3d|branding|sensory|creativ\w*|ideas)\b/i,
  ],
  ["audiovisual-production", /\b(av|audio[- ]?visual|led walls?)\b/i],
  ["event-production-management", /\b(production\w*|producer|run of show|load-in|show day)\b/i],
];

const FALLBACK: InsightCategoryId = "meeting-planning-support";

/** slug → category, for posts the title rules file in the wrong place. */
const OVERRIDES: Partial<Record<string, InsightCategoryId>> = {};

export function categorize(slug: string, title: string) {
  const id = OVERRIDES[slug] ?? RULES.find(([, rule]) => rule.test(title))?.[0] ?? FALLBACK;
  const category = INSIGHT_CATEGORIES.find((c) => c.id === id)!;
  return { categoryId: category.id, category: category.label };
}
