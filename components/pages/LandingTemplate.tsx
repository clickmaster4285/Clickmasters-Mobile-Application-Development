import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
import {
  getPageByPath,
  isLivePath,
  pagePath,
  sections,
  type LandingPage,
} from "@/content/pages";
import { getServiceCategoryPage } from "@/content/pages/service-category-pages";
import { site } from "@/lib/site";
import { IndustryArt } from "@/components/landing/IndustryArt";
import fs from "node:fs";
import nodePath from "node:path";

/** Breadcrumb level for a nested page's parent (pillar or category page). */
function parentCrumb(page: LandingPage) {
  if (!page.parentSlug) return [];
  const path = `/${page.section}/${page.parentSlug}`;
  const name =
    getPageByPath(path)?.navLabel ??
    getServiceCategoryPage(path)?.content.breadcrumbName;
  if (!name) throw new Error(`${pagePath(page)}: no parent page at ${path}`);
  return [{ name, path }];
}

/** Real photo for an industry page, if public/assets/industries/<slug>.webp exists. */
function industryPhoto(slug: string) {
  const rel = `/assets/industries/${slug}.webp`;
  return fs.existsSync(nodePath.join(process.cwd(), "public", rel))
    ? rel
    : undefined;
}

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

/**
 * Template for every service, solution, industry and hire-developers page.
 * Server-rendered, no client JS beyond the navbar. Section order follows the
 * landing-page spec: intro, overview, problems, features, process,
 * technologies, use cases, related pages, guides, FAQ, CTA.
 */
export function LandingTemplate({ page }: { page: LandingPage }) {
  const path = pagePath(page);
  const hub = sections[page.section];
  const url = `${site.url}${path}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.h1,
    serviceType: page.serviceType,
    description: page.description,
    url,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", name: "Businesses and startups" },
  };
  const useCaseLinks = page.useCases?.items ?? [];

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <header className="bg-ink pt-32 pb-16 text-cream md:pt-40 md:pb-20">
          <Container
            className={
              page.section === "industries"
                ? "grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]"
                : ""
            }
          >
            <div>
              <Breadcrumbs
                trail={[
                  { name: hub.label, path: hub.path },
                  ...parentCrumb(page),
                  { name: page.navLabel, path },
                ]}
              />
              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-hot-pink">
                {page.eyebrow}
              </p>
              <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance md:text-6xl">
                {page.h1}
              </h1>
              <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-cream/75">
                {page.intro.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-pink-strong px-7 py-4 font-semibold text-white transition-colors hover:bg-hot-pink"
                >
                  Get a free consultation
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href="#process"
                  className="inline-flex items-center rounded-full border border-cream/25 px-7 py-4 font-semibold transition-colors hover:border-cream"
                >
                  How the engagement works
                </a>
              </div>
            </div>
            {page.section === "industries" ? (
              <IndustryArt
                slug={page.slug}
                label={page.navLabel}
                image={industryPhoto(page.slug)}
                className="hidden aspect-[4/5] w-full rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] lg:block"
              />
            ) : null}
          </Container>
        </header>

        <section aria-labelledby="overview" className="py-20">
          <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <SectionHeading id="overview" kicker="Overview">
                {page.overview.heading}
              </SectionHeading>
              <div className="mt-6 space-y-5 text-base leading-8 text-ink/80">
                {page.overview.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
            <aside
              aria-label="On this page"
              className="h-fit rounded-2xl border border-ink/10 bg-white p-6 lg:sticky lg:top-28"
            >
              <p className="font-display font-bold text-ink">On this page</p>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  ["#problems", page.problems.heading],
                  ["#features", page.features.heading],
                  ["#process", page.process.heading],
                  ["#technologies", page.technologies.heading],
                  ...(page.useCases
                    ? [["#use-cases", page.useCases.heading]]
                    : []),
                  ["#page-faq-heading", "Frequently asked questions"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-ink/70 underline-offset-4 hover:text-pink-strong hover:underline"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </Container>
        </section>

        <section aria-labelledby="problems" className="bg-white py-20">
          <Container>
            <SectionHeading id="problems" kicker="Challenges we solve">
              {page.problems.heading}
            </SectionHeading>
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {page.problems.items.map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-ink/10 bg-cream p-7"
                >
                  <h3 className="font-display text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink/70">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section aria-labelledby="features" className="py-20">
          <Container>
            <SectionHeading id="features" kicker="Capabilities">
              {page.features.heading}
            </SectionHeading>
            <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {page.features.items.map((item, index) => (
                <li key={item.title} className="border-t-2 border-ink pt-5">
                  <span className="font-display text-sm font-bold text-pink-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink/70">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section aria-labelledby="process" className="bg-ink py-20 text-cream">
          <Container>
            <SectionHeading id="process" kicker="Process" tone="dark">
              {page.process.heading}
            </SectionHeading>
            <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {page.process.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-cream/10 bg-white/[0.03] p-7"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-pink-strong font-display text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-cream/70">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section aria-labelledby="technologies" className="py-20">
          <Container>
            <SectionHeading
              id="technologies"
              kicker="Technology"
              intro={page.technologies.intro}
            >
              {page.technologies.heading}
            </SectionHeading>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {page.technologies.groups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-2xl border border-ink/10 bg-white p-6"
                >
                  <h3 className="font-display font-bold">{group.label}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-cream px-3 py-1.5 text-sm text-ink/80"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {page.useCases ? (
          <section aria-labelledby="use-cases" className="bg-white py-20">
            <Container>
              <SectionHeading id="use-cases" kicker="Use cases">
                {page.useCases.heading}
              </SectionHeading>
              <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {useCaseLinks.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col rounded-2xl border border-ink/10 bg-cream p-7"
                  >
                    <h3 className="font-display text-xl font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 leading-relaxed text-ink/70">
                      {item.body}
                    </p>
                    {item.href && isLivePath(item.href) ? (
                      <Link
                        href={item.href}
                        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-pink-strong hover:underline"
                      >
                        Learn more
                        <span className="sr-only">: {item.title}</span>
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}

        <section aria-labelledby="related" className="py-20">
          <Container>
            <SectionHeading id="related" kicker="Related">
              Related to {page.navLabel.toLowerCase()}
            </SectionHeading>
            <LinkCards paths={page.related} />
            {page.guides.length ? (
              <>
                <h3 className="mt-14 font-display text-2xl font-bold">
                  Guides and resources
                </h3>
                <LinkCards paths={page.guides} />
              </>
            ) : null}
          </Container>
        </section>

        <section className="pb-20">
          <Container className="max-w-4xl">
            <PageFaq
              items={page.faqs}
              heading={`${page.navLabel}: frequently asked questions`}
            />
          </Container>
        </section>

        <div className="pb-24">
          <Container>
            <CtaBand heading={page.cta.heading} body={page.cta.body} />
          </Container>
        </div>
      </main>
      <Footer />
      <JsonLd data={serviceSchema} />
    </div>
  );
}
