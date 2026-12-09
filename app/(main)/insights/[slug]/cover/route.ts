import { getInsightCover } from "@/lib/insights";

// About half the CMS covers are stored inline as base64. Serving them as real image files
// keeps them out of the page HTML and lets next/image resize them and convert to AVIF/WebP.
export async function GET(_req: Request, { params }: RouteContext<"/insights/[slug]/cover">) {
  const { slug } = await params;
  const cover = await getInsightCover(slug);
  if (!cover) return new Response("Not found", { status: 404 });

  return new Response(cover.bytes as BodyInit, {
    headers: {
      "content-type": cover.type,
      "cache-control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800",
    },
  });
}
