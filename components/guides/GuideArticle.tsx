import Link from "next/link";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import {
  getChildren,
  getGuide,
  guides,
  guideWordCount,
  type Guide,
} from "@/content/guides";
import { formatGuideDate, guideDates } from "@/content/guides/dates";
import { site } from "@/lib/site";
import { isLivePath, labelFor } from "@/content/pages";
import { PageFaq } from "@/components/landing/PageFaq";
import {
  BreadcrumbJsonLd,
  RouteBreadcrumbJsonLd,
  trailFromPath,
  type Crumb,
} from "@/components/seo/StructuredData";

/**
 * Commercial page each guide hands off to (hybrid architecture: guides
 * stay informational, the service/industry page owns the commercial term).
 */
const serviceForHub: Record<string, string> = {
  "/ios-development": "/services/mobile-app-development/ios-app-development",
  "/android-development": "/services/mobile-app-development/android-app-development",
  "/cross-platform-flutter-rn": "/services/mobile-app-development/cross-platform-app-development",
  "/cost-pricing": "/services/mobile-app-development",
  "/how-to-build-an-app": "/solutions/mvp-development",
};
const serviceForGuide: Record<string, string> = {
  "/cross-platform-flutter-rn/kotlin-multiplatform":
    "/services/mobile-app-development/cross-platform-app-development",
  "/how-to-build-an-app/build-an-app-for-my-business":
    "/solutions/business-app-development",
  "/how-to-build-an-app/hybrid-app-development":
    "/services/mobile-app-development/cross-platform-app-development",
  "/industry-ecommerce/grocery-delivery-app":
    "/industries/ecommerce-app-development",
  "/industry-ecommerce/delivery-app": "/industries/logistics-app-development",
};

function relatedGuides(guide: Guide) {
  const siblings = getChildren(guide.hubPath).filter(
    (item) => item.path !== guide.path,
  );
  const hubs = guides.filter(
    (item) => item.kind === "hub" && item.path !== guide.path,
  );
  const unique = new Map<string, Guide>();
  for (const item of [...siblings, ...hubs]) {
    if (item.path !== guide.path) unique.set(item.path, item);
  }
  return [...unique.values()].slice(0, 6);
}

export function GuideArticle({ guide }: { guide: Guide }) {
  const parent = guide.kind === "article" ? getGuide(guide.hubPath) : undefined;
  const related = relatedGuides(guide);
  const servicePath =
    serviceForGuide[guide.path] ?? serviceForHub[guide.hubPath];
  const servicePage =
    servicePath && isLivePath(servicePath) ? servicePath : undefined;
  // Hub crumb: the parent guide, or for industry guides (whose hub is the
  // /solutions page, not a guide) the hub page itself.
  const hub: Crumb | undefined = parent
    ? { name: parent.h1, path: parent.path }
    : guide.kind === "article"
      ? trailFromPath(guide.hubPath).at(-1)
      : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: guide.h1,
    serviceType: guide.serviceType,
    description: guide.description,
    url: `${site.url}${guide.path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: "Worldwide",
  };
  const { published, updated } = guideDates(guide.path);
  const url = `${site.url}${guide.path}`;
  // Article schema for the guide itself; the author is the organization
  // because the repo names no individual writer.
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.h1,
    name: guide.title,
    description: guide.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: published,
    dateModified: updated,
    author: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
    },
    publisher: { "@id": `${site.url}/#organization` },
    image: `${site.url}/og-image.png`,
    inLanguage: "en",
    wordCount: guideWordCount(guide),
    ...(parent ? { articleSection: parent.h1 } : {}),
    isPartOf: { "@id": `${site.url}/#website` },
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main className="px-6 lg:px-10 pt-36 pb-20">
        <article className="mx-auto max-w-3xl">
          <nav className="text-sm text-ink/60">
            <Link href="/" className="hover:text-hot-pink">
              Home
            </Link>
            {hub ? (
              <>
                <span className="px-2">/</span>
                <Link href={hub.path} className="hover:text-hot-pink">
                  {hub.name}
                </Link>
              </>
            ) : null}
          </nav>
          <p className="mt-8 font-script text-3xl text-pink-strong">guide</p>
          <h1 className="mt-2 font-display font-extrabold text-4xl md:text-6xl leading-[0.95] tracking-tight">
            {guide.h1}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            {guide.description}
          </p>
          <p className="mt-4 text-sm text-ink/70">
            By{" "}
            <Link href="/about" className="font-semibold text-ink underline">
              {site.name}
            </Link>
            {" · "}Published{" "}
            <time dateTime={published}>{formatGuideDate(published)}</time>
            {updated !== published ? (
              <>
                {" · "}Updated{" "}
                <time dateTime={updated}>{formatGuideDate(updated)}</time>
              </>
            ) : null}
          </p>
          <div className="mt-10 space-y-5 text-base leading-8 text-ink/80">
            {guide.body.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
          {guide.faq?.length ? (
            <PageFaq
              items={guide.faq}
              heading={`${guide.h1}: frequently asked questions`}
              className="mt-14"
            />
          ) : null}
          <div className="mt-12 rounded-3xl bg-ink text-cream p-8">
            <h2 className="font-display font-extrabold text-3xl">
              Get a scoped plan: {guide.h1}
            </h2>
            <p className="mt-3 text-cream/70 leading-relaxed">
              Send the flows, the platforms, and the systems the app must call.
              We will reply with what is in the first release and what should
              wait. This guide is not a quote and not a test report.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-pink-strong px-6 py-3 font-semibold text-white"
              >
                Get a free consultation
              </Link>
              {servicePage ? (
                <Link
                  href={servicePage}
                  className="inline-flex rounded-full border border-cream/25 px-6 py-3 font-semibold text-cream hover:border-cream"
                >
                  Our {labelFor(servicePage)} services
                </Link>
              ) : null}
            </div>
          </div>
          <div className="mt-14">
            <h2 className="font-display font-bold text-2xl">
              Guides related to {guide.h1}
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className="font-semibold text-pink-strong"
                  >
                    {item.h1}
                  </Link>
                  <p className="text-sm text-ink/60">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(article).replace(/</g, "\\u003c"),
        }}
      />
      {hub && !guide.path.startsWith(`${hub.path}/`) ? (
        // Industry guides (/industry-*/...) sit under /solutions, but their
        // first URL segment is not a page (410): use the visible trail.
        <BreadcrumbJsonLd trail={[hub, { name: guide.h1, path: guide.path }]} />
      ) : (
        // Built from the URL segments; labels match the visible breadcrumb.
        <RouteBreadcrumbJsonLd
          path={guide.path}
          names={{
            ...(hub ? { [hub.path]: hub.name } : {}),
            [guide.path]: guide.h1,
          }}
        />
      )}
    </div>
  );
}
