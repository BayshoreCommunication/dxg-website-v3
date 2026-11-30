import type { StaticImageData } from "next/image";
import adventhealth from "@/public/assets/clients/adventhealth.png";
import aes from "@/public/assets/clients/aes.svg";
import americanTranslators from "@/public/assets/clients/american-translators-association.png";
import asds from "@/public/assets/clients/asds.png";
import aviSpl from "@/public/assets/clients/avi-spl.png";
import fordFoundation from "@/public/assets/clients/ford-foundation.png";
import greaterOrlando from "@/public/assets/clients/greater-orlando-aviation-authority.png";
import hennessy from "@/public/assets/clients/hennessy.png";
import phocuswright from "@/public/assets/clients/phocuswright.png";
import seea from "@/public/assets/clients/seea.png";
import seiu from "@/public/assets/clients/1199seiu.png";

export type ClientLogo = { name: string; logo: StaticImageData };

// Order matches Figma → Trusted By Section → Logo Track (Client 1–11 Logo).
// AES: official vector logo (aes.com). SEEA: official 480px PNG (seealliance.org).
// The rest: Figma exports (320×90) — swap in official vector files when the client supplies them.
export const clientLogos: ClientLogo[] = [
  { name: "1199SEIU United Healthcare Workers East", logo: seiu },
  { name: "American Society for Dermatologic Surgery", logo: asds },
  { name: "Ford Foundation", logo: fordFoundation },
  { name: "Hennessy", logo: hennessy },
  { name: "Phocuswright", logo: phocuswright },
  { name: "Greater Orlando Aviation Authority", logo: greaterOrlando },
  { name: "AVI-SPL", logo: aviSpl },
  { name: "AdventHealth", logo: adventhealth },
  { name: "American Translators Association", logo: americanTranslators },
  { name: "Southeast Energy Efficiency Alliance", logo: seea },
  { name: "AES", logo: aes },
];
