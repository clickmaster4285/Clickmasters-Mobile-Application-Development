import type { Metadata } from "next";
import { canonicalUrl } from "./config";
import { getPageEdits } from "./client";
import { safeImageUrl, safeUrl } from "./sanitize";
import { slugToPath } from "./slug";
import { defaultOgImage, site } from "@/lib/site";
import type { CmsPage, CmsSeo } from "./types";

function nonEmpty(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== ""
    ? value.trim()
    : undefined;
}

function resolveCanonical(value: unknown): string | undefined {
  const url = safeUrl(nonEmpty(value));
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith("/")) return canonicalUrl(url);
  return undefined;
}

function resolveRobots(
  robots: unknown,
  noindex: boolean | undefined,
): string | undefined {
  const value = nonEmpty(robots);
  if (!noindex || (value && /noindex/i.test(value))) return value;
  // Force noindex, keep any other directives (e.g. "follow").
  const rest = (value ?? "")
    .split(",")
    .map((d) => d.trim())
    .filter((d) => d && !/^index$/i.test(d));
  return ["noindex", ...rest].join(", ");
}

function twitterHandle(value: unknown): string | undefined {
  const handle = nonEmpty(value);
  if (!handle) return undefined;
  return handle.startsWith("@") ? handle : `@${handle}`;
}

/**
 * Overlay CMS SEO fields on top of an existing Metadata object. Only fields
 * that are actually set in the CMS override the base.
 */
export function mergeSeo(
  base: Metadata,
  seo: CmsSeo | undefined,
  options: { noindex?: boolean } = {},
): Metadata {
  if (!seo && !options.noindex) return base;
  const s = seo ?? {};

  const title = nonEmpty(s.title);
  const description = nonEmpty(s.metaDescription);
  const canonical = resolveCanonical(s.canonicalUrl);
  const robots = resolveRobots(s.robots, options.noindex);
  const ogTitle = nonEmpty(s.ogTitle) ?? title;
  const ogDescription = nonEmpty(s.ogDescription) ?? description;
  const ogImage = safeImageUrl(nonEmpty(s.ogImage));
  const handle = twitterHandle(s.twitterHandle);

  const next: Metadata = { ...base };
  if (title) next.title = { absolute: title };
  if (description) next.description = description;
  if (canonical) next.alternates = { ...(base.alternates ?? {}), canonical };
  if (robots) next.robots = robots;

  if (ogTitle || ogDescription || ogImage || canonical) {
    next.openGraph = {
      ...(base.openGraph ?? {}),
      ...(ogTitle ? { title: ogTitle } : {}),
      ...(ogDescription ? { description: ogDescription } : {}),
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
      ...(canonical ? { url: canonical } : {}),
    };
  }

  if (ogTitle || ogDescription || ogImage || handle) {
    next.twitter = {
      ...(base.twitter ?? {}),
      ...(ogTitle ? { title: ogTitle } : {}),
      ...(ogDescription ? { description: ogDescription } : {}),
      ...(ogImage ? { images: [ogImage] } : {}),
      ...(handle ? { site: handle, creator: handle } : {}),
    } as Metadata["twitter"];
  }

  return next;
}

/** Metadata for a created (CMS) page. */
export function createdPageMetadata(page: CmsPage, slug: string): Metadata {
  const path = slugToPath(slug);
  const title = nonEmpty(page.title);
  const base: Metadata = {
    ...(title ? { title: { absolute: title } } : {}),
    alternates: { canonical: canonicalUrl(path) },
    openGraph: {
      ...(title ? { title } : {}),
      url: canonicalUrl(path),
      type: page.pageType === "blog" ? "article" : "website",
      ...(safeImageUrl(page.featuredImage)
        ? { images: [{ url: safeImageUrl(page.featuredImage)! }] }
        : {}),
    },
  };
  return mergeSeo(base, page.seo, { noindex: page.noindex === true });
}

function plainTitle(title: Metadata["title"]): string | undefined {
  if (typeof title === "string") return nonEmpty(title);
  if (title && typeof title === "object" && "absolute" in title) {
    return nonEmpty(title.absolute);
  }
  return undefined;
}

/**
 * Fill the share tags every page needs from the page's own metadata.
 *
 * Next.js replaces (does not deep-merge) `openGraph` / `twitter` between the
 * root layout and a page, so pages either inherited the homepage's og:url,
 * og:title and twitter:title/description, or lost og:url and og:image when
 * they set their own `openGraph`. Every route's metadata passes through
 * withEditedSeo, so completing it here fixes all pages at once. Values a
 * page or the CMS sets explicitly are kept.
 */
export function completeSocialMetadata(
  path: string,
  metadata: Metadata,
): Metadata {
  const canonical = metadata.alternates?.canonical ?? path;
  const canonicalHref =
    typeof canonical === "string"
      ? canonical
      : canonical instanceof URL
        ? canonical.href
        : canonical.url.toString();
  const url = /^https?:\/\//i.test(canonicalHref)
    ? canonicalHref
    : `${site.url}${canonicalHref === "/" ? "" : canonicalHref}`;

  const og = metadata.openGraph ?? {};
  const title = plainTitle(og.title) ?? plainTitle(metadata.title);
  const description = og.description ?? metadata.description ?? undefined;
  const images = og.images ?? [defaultOgImage];

  const tw = metadata.twitter ?? {};
  return {
    ...metadata,
    alternates: { ...(metadata.alternates ?? {}), canonical },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      ...og,
      url: og.url ?? url,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images,
    },
    twitter: {
      card: "summary_large_image",
      ...tw,
      ...((plainTitle(tw.title) ?? title)
        ? { title: plainTitle(tw.title) ?? title }
        : {}),
      ...((tw.description ?? description)
        ? { description: tw.description ?? description }
        : {}),
      images: tw.images ?? images,
    } as Metadata["twitter"],
  };
}

/**
 * B4 — apply edited-page SEO on the server for any route (code-owned or created).
 * Without edits (or with the ERP down) only the share tags are completed.
 */
export async function withEditedSeo(
  path: string,
  base: Metadata,
): Promise<Metadata> {
  let merged = base;
  try {
    const edits = await getPageEdits(path);
    if (edits) merged = mergeSeo(base, edits.seo);
  } catch {
    // ERP unreachable: keep the page's own metadata.
  }
  return completeSocialMetadata(path, merged);
}
