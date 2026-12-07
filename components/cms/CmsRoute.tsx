import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCmsPage, getCmsPages } from "@/lib/cms/client";
import { decidePath } from "@/lib/library";
import { createdPageMetadata, withEditedSeo } from "@/lib/cms/metadata";
import { normalizeSlug, slugToPath } from "@/lib/cms/slug";
import { CmsPage } from "./CmsPage";
import { RouteBreadcrumbJsonLd } from "@/components/seo/StructuredData";

/**
 * A5 step 2/3: render the created page for `path`, or a normal 404.
 * Used as the fallback of the code-owned dynamic routes ([service],
 * [service]/[slug]) and by the deep [...rest] route.
 */
export async function renderCmsPageOrNotFound(
  path: string,
  { fresh = false }: { fresh?: boolean } = {},
) {
  const slug = normalizeSlug(path);
  const page = await getCmsPage(slug, fresh);
  if (!page) notFound();
  const pagePath = slugToPath(slug);
  const title = typeof page.title === "string" ? page.title.trim() : "";
  // Breadcrumb parents must be real pages: guides or other ERP pages
  // (cached list; on ERP failure the trail is just Home > this page).
  const pages = await getCmsPages(fresh);
  const cmsPaths = new Set(
    pages
      .filter((p) => typeof p.slug === "string")
      .map((p) => slugToPath(normalizeSlug(p.slug as string))),
  );
  const segments = pagePath.split("/").filter(Boolean);
  const parents = segments
    .slice(0, -1)
    .map((_, i) => `/${segments.slice(0, i + 1).join("/")}`)
    .filter((p) => cmsPaths.has(p) || decidePath(p).type === "guide");
  return (
    <>
      <CmsPage page={page} />
      <RouteBreadcrumbJsonLd
        path={pagePath}
        names={title ? { [pagePath]: title } : undefined}
        pages={parents}
      />
    </>
  );
}

/** Metadata for the created page at `path` (with edited SEO on top), or `fallback`. */
export async function cmsMetadataOr(
  path: string,
  fallback: Metadata,
  { fresh = false }: { fresh?: boolean } = {},
): Promise<Metadata> {
  const slug = normalizeSlug(path);
  const [page, pages] = await Promise.all([
    getCmsPage(slug, fresh),
    getCmsPages(fresh),
  ]);
  if (!page) return fallback;

  const listed = pages.find(
    (p) => typeof p.slug === "string" && normalizeSlug(p.slug) === slug,
  );
  const withNoindex =
    listed?.noindex === true ? { ...page, noindex: true } : page;
  return withEditedSeo(
    slugToPath(slug),
    createdPageMetadata(withNoindex, slug),
  );
}
