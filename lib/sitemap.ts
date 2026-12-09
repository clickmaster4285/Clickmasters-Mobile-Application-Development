import { site } from "@/lib/site";

/** Date the content/pages architecture went live; real, not request time. */
export const LANDING_PAGES_DATE = "2026-12-09";

export function urlset(entries: { path: string; lastmod?: string }[]) {
  const body = entries
    .map(
      ({ path, lastmod }) =>
        `  <url>\n    <loc>${site.url}${path === "/" ? "" : path}</loc>${
          lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""
        }\n  </url>`,
    )
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
