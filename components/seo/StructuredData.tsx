import { site } from "@/lib/site";

// Small JSON-LD helpers shared by pages. Escape "<" so content can never
// close the <script> element.
function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export type FaqItem = { q: string; a: string };

/** FAQPage schema. Only use where the same questions and answers are visible. */
export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }}
    />
  );
}

export type Crumb = { name: string; path: string };

/** BreadcrumbList schema. `trail` excludes Home, which is always first. */
export function BreadcrumbJsonLd({ trail }: { trail: Crumb[] }) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.path === "/" ? site.url : `${site.url}${item.path}`,
        })),
      }}
    />
  );
}

/** Display names for top-level routes; other segments are title-cased. */
const ROUTE_NAMES: Record<string, string> = {
  "/about": "About",
  "/contact": "Contact",
  "/services": "Services",
  "/solutions": "Solutions",
  "/industries": "Industries",
  "/technologies": "Technologies",
  "/hire-developers": "Hire Developers",
  "/resources": "Resources",
  "/blog": "Blog",
  "/privacy": "Privacy policy",
  "/terms": "Terms of use",
};

function segmentName(segment: string) {
  const words = decodeURIComponent(segment).replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/**
 * Breadcrumb trail built from the route segments of `path`
 * ("/a/b" -> a, a/b). `names` overrides the label for any prefix path,
 * e.g. a guide's H1 or a CMS page title. When `pages` is given, an
 * intermediate segment is kept only if it is listed there (or named), so
 * the trail never links to a URL that is not a page.
 */
export function trailFromPath(
  path: string,
  names: Record<string, string> = {},
  pages?: string[],
): Crumb[] {
  const segments = path.split(/[?#]/)[0].split("/").filter(Boolean);
  const trail: Crumb[] = [];
  segments.forEach((segment, index) => {
    const prefix = `/${segments.slice(0, index + 1).join("/")}`;
    const last = index === segments.length - 1;
    if (!last && pages && !pages.includes(prefix) && !names[prefix]) return;
    trail.push({
      name: names[prefix] ?? ROUTE_NAMES[prefix] ?? segmentName(segment),
      path: prefix,
    });
  });
  return trail;
}

/** BreadcrumbList for an inner page, derived from its URL path. */
export function RouteBreadcrumbJsonLd({
  path,
  names,
  pages,
}: {
  path: string;
  names?: Record<string, string>;
  pages?: string[];
}) {
  const trail = trailFromPath(path, names, pages);
  if (trail.length === 0) return null;
  return <BreadcrumbJsonLd trail={trail} />;
}
