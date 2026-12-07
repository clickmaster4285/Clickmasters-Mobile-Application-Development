import { site } from "@/lib/site";

export function SiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        email: site.email,
        telephone: site.phoneSchema,
        logo: `${site.url}/assets/logo_white.webp`,
        description:
          "Remote-first mobile app development company serving clients in the United States and worldwide, building custom iOS, Android, Flutter and React Native apps.",
        areaServed: ["United States", "Worldwide"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          telephone: site.phoneSchema,
          availableLanguage: "English",
        },
        // sameAs (official social/directory profiles) and address are
        // intentionally omitted until real, owned URLs/address are provided.
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
