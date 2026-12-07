import { guides } from "@/content/guides";
import { guideDates } from "@/content/guides/dates";
import { site } from "@/lib/site";

// <lastmod> is the guide's real last content change (content/guides/dates.ts),
// not the time of the request.
export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${guides
  .map(
    (guide) => `  <url>
    <loc>${site.url}${guide.path}</loc>
    <lastmod>${guideDates(guide.path).updated}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
