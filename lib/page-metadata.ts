import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, pagesIn, type PageSection } from "@/content/pages";
import { withEditedSeo } from "@/lib/cms/metadata";

/** Indexable page metadata; withEditedSeo completes OG/Twitter tags. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
): Promise<Metadata> {
  return withEditedSeo(path, {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: { title, description, type },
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
  );
}

export function requirePage(section: PageSection, slug: string) {
  const page = getPage(section, slug);
  if (!page) notFound();
  return page;
}
