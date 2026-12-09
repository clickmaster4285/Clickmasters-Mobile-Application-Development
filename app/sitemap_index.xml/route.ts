import { site } from "@/lib/site";

// Child sitemaps carry their own dates; the index omits <lastmod> rather
// than stamping every request with the current time.
export async function GET() {
  const maps = [
    "sitemap_pages.xml",
    "sitemap_services.xml",
    "sitemap_solutions.xml",
    "sitemap_resources.xml",
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${maps.map((m) => `  <sitemap>\n    <loc>${site.url}/${m}</loc>\n  </sitemap>`).join("\n")}
</sitemapindex>`;

  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
