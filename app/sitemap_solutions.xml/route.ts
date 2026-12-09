import { pagePath, pagesIn } from "@/content/pages";
import { LANDING_PAGES_DATE, urlset } from "@/lib/sitemap";

// Solutions and industries landing pages.
export async function GET() {
  return urlset(
    [
      "/solutions",
      ...pagesIn("solutions").map(pagePath),
      "/industries",
      ...pagesIn("industries").map(pagePath),
    ].map((path) => ({ path, lastmod: LANDING_PAGES_DATE })),
  );
}
