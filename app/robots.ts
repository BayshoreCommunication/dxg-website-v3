import type { MetadataRoute } from "next";
import { allowIndexing } from "@/config/site";

// Pre-launch: block every crawler. Flip SITE_INDEXING=true at launch (see config/site.ts).
export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/" } };
}
