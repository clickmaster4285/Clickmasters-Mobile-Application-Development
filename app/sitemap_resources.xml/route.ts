import { hireSectionLive, pagePath, pagesIn } from "@/content/pages";
import { LANDING_PAGES_DATE, urlset } from "@/lib/sitemap";

// Resources, the blog index, and (once enabled) hire-developers pages.
export async function GET() {
  return urlset(
    [
      "/resources",
      ...pagesIn("resources").map(pagePath),
      "/blog",
      ...(hireSectionLive
        ? ["/hire-developers", ...pagesIn("hire-developers").map(pagePath)]
        : []),
    ].map((path) => ({ path, lastmod: LANDING_PAGES_DATE })),
  );
}
