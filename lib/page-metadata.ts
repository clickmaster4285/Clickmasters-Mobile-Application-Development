import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPage,
  getPageByPath,
  pagePath,
  pagesIn,
  type PageSection,
} from "@/content/pages";
import { withEditedSeo } from "@/lib/cms/metadata";

/** Indexable page metadata; withEditedSeo completes OG/Twitter tags. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
  og: {
    title: string;
    description: string;
    image?: { url: string; width: number; height: number; alt: string };
  } = { title, description },
): Promise<Metadata> {
  return withEditedSeo(path, {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      title: og.title,
      description: og.description,
      type,
      ...(og.image ? { images: [og.image] } : {}),
    },
  });
}

export function sectionStaticParams(section: PageSection) {
  return pagesIn(section).map((page) => ({ slug: page.slug }));
}

export async function sectionPageMetadata(
  section: PageSection,
  slug: string,
): Promise<Metadata> {
  const page = getPage(section, slug);
  if (!page) return { title: "Page Not Found", robots: { index: false } };
  return pageMetadata(
    `/${section}/${slug}`,
    page.title,
    page.description,
    section === "resources" ? "article" : "website",
    "og" in page && page.og ? page.og : undefined,
  );
}

/**
 * Static params for a catch-all section route ([...slug]): one entry per
 * page, including child pages nested under a parent slug.
 */
export function sectionPathParams(section: PageSection) {
  return pagesIn(section).map((page) => ({
    slug: pagePath(page).split("/").slice(2),
  }));
}

/** Metadata for a page addressed by its full path (nested pages too). */
export async function pathPageMetadata(path: string): Promise<Metadata> {
  const page = getPageByPath(path);
  if (!page) return { title: "Page Not Found", robots: { index: false } };
  return pageMetadata(
    path,
    page.title,
    page.description,
    page.section === "resources" ? "article" : "website",
    "og" in page && page.og ? page.og : undefined,
  );
}

export function requirePageByPath(path: string) {
  const page = getPageByPath(path);
  if (!page) notFound();
  return page;
}

export function requirePage(section: PageSection, slug: string) {
  const page = getPage(section, slug);
  if (!page) notFound();
  return page;
}
