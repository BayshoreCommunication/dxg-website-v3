import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Next 16 only allows quality 75 by default; photos use 90 for crisp detail.
    qualities: [75, 90],
    // AVIF first (better quality per byte), WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Insight (blog) covers that the CMS hosts on Cloudinary.
    remotePatterns: [new URL("https://res.cloudinary.com/dmjgvdacq/image/upload/**")],
  },
  // The blog used to live at /insight; it is /insights now to match the "Insights" nav item.
  async redirects() {
    return [
      { source: "/insight", destination: "/insights", permanent: true },
      { source: "/insight/:path*", destination: "/insights/:path*", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
