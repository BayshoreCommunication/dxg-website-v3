import type { StaticImageData } from "next/image";
import aviSpl from "@/public/assets/case-studies/AVI-SPL-SAS-2025.png";
import bitcon from "@/public/assets/case-studies/bitcon-2022.jpg";
import gih from "@/public/assets/case-studies/gih-ac-2026.jpg";
import gma from "@/public/assets/case-studies/gma-june-2024.jpg";
import sepc from "@/public/assets/case-studies/sepc-nashville-2026.jpg";
import shriners from "@/public/assets/case-studies/shriners-2026.jpg";

export type CaseStudy = {
  slug: string;
  title: string;
  eyebrow: string;
  image: StaticImageData;
};

const caseStudy = (slug: string, title: string, image: StaticImageData): CaseStudy => ({
  slug,
  title,
  eyebrow: "Showcase event",
  image,
});

// Images exported from Figma at 2x (Case Study Mosaic → Image layers).
export const caseStudies = {
  aviSpl: caseStudy("womens-conference-of-florida-2022", "Women’s Conference of Florida 2022", aviSpl),
  bitcon: caseStudy("bitcon-2022", "Bitcon 2022", bitcon),
  sepc: caseStudy("sepc-nashville-2026", "SEPC Nashville 2026", sepc),
  gma: caseStudy("gma-june-2024", "GMA June 2024", gma),
  gih: caseStudy("gih-ac-2026", "GIH AC 2026", gih),
  shriners: caseStudy("shriners-2026", "Shriners 2026", shriners),
} satisfies Record<string, CaseStudy>;

/**
 * Featured Work mosaic (Figma "Case Study Mosaic"): two rows.
 * Row A — two stacked tiles left, one tall tile right.
 * Row B — one tall tile left, two stacked tiles right.
 */
export const featuredMosaic = [
  { tall: caseStudies.sepc, stacked: [caseStudies.aviSpl, caseStudies.bitcon], tallSide: "right" },
  { tall: caseStudies.gma, stacked: [caseStudies.gih, caseStudies.shriners], tallSide: "left" },
] as const;
