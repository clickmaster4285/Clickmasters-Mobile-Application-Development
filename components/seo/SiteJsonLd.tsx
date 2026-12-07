import { company, site } from "@/lib/site";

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
        // founder, foundingDate, address and sameAs are emitted only once
        // they are filled in `company` (lib/site.ts) with verified facts.
        ...(company.founder
          ? {
              founder: {
                "@type": "Person",
                name: company.founder.name,
                ...(company.founder.url ? { url: company.founder.url } : {}),
              },
            }
          : {}),
        ...(company.foundingYear
          ? { foundingDate: String(company.foundingYear) }
          : {}),
        ...(company.office
          ? { address: { "@type": "PostalAddress", ...company.office } }
          : {}),
        ...(company.sameAs.length ? { sameAs: company.sameAs } : {}),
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
