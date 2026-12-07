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
