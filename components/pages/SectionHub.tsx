import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageFaq } from "@/components/landing/PageFaq";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import {
  Container,
  CtaBand,
  LinkCards,
  SectionHeading,
} from "@/components/pages/blocks";
import { pagePath, pagesIn, sections, type PageSection } from "@/content/pages";
import type { FaqItem } from "@/components/seo/StructuredData";
import { site } from "@/lib/site";

/**
 * Index page for a section (/services, /solutions, /industries,
 * /hire-developers, /resources): lists every published page in it, plus
 * optional extra copy, guide links and FAQ.
 */
export function SectionHub({
  section,
  h1,
  intro,
  children,
  extraLinks,
  extraLinksHeading,
  faqs,
  cta,
}: {
  section: PageSection;
  h1: string;
  intro: string[];
  children?: React.ReactNode;
  extraLinks?: string[];
  extraLinksHeading?: string;
  faqs?: FaqItem[];
  cta: { heading: string; body: string };
}) {
  const meta = sections[section];
  const pages = pagesIn(section);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: meta.heading,
    itemListElement: pages.map((page, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${site.url}${pagePath(page)}`,
      name: page.h1,
    })),
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <header className="bg-ink pt-32 pb-16 text-cream md:pt-40 md:pb-20">
          <Container>
            <Breadcrumbs trail={[{ name: meta.label, path: meta.path }]} />
            <h1 className="mt-10 max-w-4xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance md:text-6xl">
              {h1}
            </h1>
            <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-cream/75">
              {intro.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Container>
        </header>

        <section aria-labelledby="hub-list" className="py-20">
          <Container>
            <SectionHeading id="hub-list" kicker={meta.label}>
              {meta.heading}
            </SectionHeading>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={pagePath(page)}
                    className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7 transition-colors hover:border-pink-strong/60"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-display text-xl font-bold">
                        {page.navLabel}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-1 size-5 shrink-0 text-ink/40 transition-colors group-hover:text-pink-strong"
                      />
                    </span>
                    <span className="mt-3 text-sm leading-relaxed text-ink/65">
                      {page.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {children}

        {extraLinks?.length ? (
          <section aria-labelledby="hub-extra" className="pb-20">
            <Container>
              <SectionHeading id="hub-extra">
                {extraLinksHeading ?? "Related guides"}
              </SectionHeading>
              <LinkCards paths={extraLinks} />
            </Container>
          </section>
        ) : null}

        {faqs?.length ? (
          <section className="pb-20">
            <Container className="max-w-4xl">
              <PageFaq
                items={faqs}
                heading={`${meta.label}: frequently asked questions`}
              />
            </Container>
          </section>
        ) : null}

        <div className="pb-24">
          <Container>
            <CtaBand heading={cta.heading} body={cta.body} />
          </Container>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemList).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
