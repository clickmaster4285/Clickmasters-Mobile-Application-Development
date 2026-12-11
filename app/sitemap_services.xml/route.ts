import { guides } from "@/content/guides";
import { guideDates } from "@/content/guides/dates";
import { pagePath, pagesIn } from "@/content/pages";
import { serviceCategoryPages } from "@/content/pages/service-category-pages";
import { LANDING_PAGES_DATE, urlset } from "@/lib/sitemap";

// Service and technology landing pages plus the kept guides. <lastmod> is the real date of
// the last content change (content/guides/dates.ts), not the request time.
export async function GET() {
  return urlset([
    { path: "/services", lastmod: LANDING_PAGES_DATE },
    ...serviceCategoryPages.map((page) => ({
      path: page.path,
      lastmod: LANDING_PAGES_DATE,
    })),
    ...pagesIn("services").map((page) => ({
      path: pagePath(page),
      lastmod: LANDING_PAGES_DATE,
    })),
    { path: "/technologies", lastmod: LANDING_PAGES_DATE },
    ...pagesIn("technologies").map((page) => ({
      path: pagePath(page),
      lastmod: LANDING_PAGES_DATE,
    })),
    ...guides.map((guide) => ({
      path: guide.path,
      lastmod: guideDates(guide.path).updated,
    })),
  ]);
}
