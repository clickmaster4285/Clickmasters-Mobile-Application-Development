import { getCmsPages } from "@/lib/cms/client";
import { normalizeSlug, slugToPath } from "@/lib/cms/slug";
import { site } from "@/lib/site";

// Code-owned pages. No <lastmod>: there is no reliable per-page date, and a
// lastmod that is always "today" teaches Google to ignore the field.
// Section hubs (/services, /solutions, ...) are in their own sitemaps.
const codePages = ["", "/about", "/contact", "/privacy", "/terms"];

function urlElement(url: string, lastMod?: string) {
  return `  <url>
    <loc>${url}</loc>${lastMod ? `\n    <lastmod>${lastMod}</lastmod>` : ""}
  </url>`;
}

function isoDate(value: unknown) {
  if (typeof value !== "string") return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? undefined
    : date.toISOString().split("T")[0];
}

export async function GET() {
  // Pages created in the ERP CMS (empty when the CMS is off or unreachable),
  // except noindex pages and URLs already listed.
  const listed = new Set(codePages.map((p) => p || "/"));
  const cmsPages = (await getCmsPages())
    .filter((p) => typeof p.slug === "string" && p.noindex !== true)
    .map((p) => ({
      path: slugToPath(normalizeSlug(p.slug as string)),
      lastMod: isoDate(p.publishedAt),
    }))
    .filter(
      (p) => !listed.has(p.path) && !listed.has(p.path.replace(/\/$/, "")),
    );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
  ...codePages.map((page) => urlElement(`${site.url}${page}`)),
  ...cmsPages.map((p) => urlElement(`${site.url}${p.path}`, p.lastMod)),
].join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
