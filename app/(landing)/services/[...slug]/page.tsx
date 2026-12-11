import type { Metadata } from "next";
import { LandingTemplate } from "@/components/pages/LandingTemplate";
import { MobileAppDevelopmentPillar } from "@/components/pages/MobileAppDevelopmentPillar";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import { getLongform } from "@/content/pages/longform-pages";
import {
  getServiceCategoryPage,
  serviceCategoryPages,
} from "@/content/pages/service-category-pages";
import type { LandingPage } from "@/content/pages";
import {
  pageMetadata,
  pathPageMetadata,
  requirePageByPath,
  sectionPathParams,
} from "@/lib/page-metadata";

const SECTION = "services";

// Catch-all so child pages can sit under their pillar, e.g.
// /services/mobile-app-development/ios-app-development. Only published
// paths exist; anything else is a 404. Old flat URLs 301-redirect
// (next.config.mjs).
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...sectionPathParams(SECTION),
    // Category pages, e.g. /services/app-design-engineering.
    ...serviceCategoryPages.map((page) => ({
      slug: page.path.split("/").slice(2),
    })),
  ];
}

type Props = { params: Promise<{ slug: string[] }> };

const toPath = (slug: string[]) => `/${SECTION}/${slug.join("/")}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = toPath((await params).slug);
  const category = getServiceCategoryPage(path);
  if (category) {
    return pageMetadata(
      path,
      category.title,
      category.description,
      "website",
      category.og,
    );
  }
  return pathPageMetadata(path);
}

export default async function Page({ params }: Props) {
  const path = toPath((await params).slug);
  const category = getServiceCategoryPage(path);
  if (category) {
    return <LongformTemplate page={category.head} content={category.content} />;
  }
  const page = requirePageByPath(path) as LandingPage;
  // The umbrella service is a long-form pillar page with its own layout.
  if (page.slug === "mobile-app-development" && !page.parentSlug) {
    return <MobileAppDevelopmentPillar page={page} />;
  }
  // Cluster pages rebuilt as long-form content use the block template.
  const longform = getLongform(path);
  if (longform) return <LongformTemplate page={page} content={longform} />;
  return <LandingTemplate page={page} />;
}
