import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import fs from "node:fs";
import nodePath from "node:path";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { IndustryArt } from "@/components/landing/IndustryArt";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { Container, SectionHeading } from "@/components/pages/blocks";
import { FaqJsonLd } from "@/components/seo/StructuredData";
import {
  isLivePath,
  pagePath,
  sections,
  type LandingPage,
} from "@/content/pages";
import {
  faqLinks,
  pillar,
  pillarFaqs,
  type PillarTable,
} from "@/content/pages/pillar-mobile-app-development";
import { site } from "@/lib/site";

/**
 * Long-form pillar page for /services/mobile-app-development. Server
 * rendered; content lives in content/pages/pillar-mobile-app-development.ts.
 * Metadata (title, description, OG) still comes from the LandingPage entry
 * in services-core.ts so the nav, sitemap and keyword checks keep working.
 */

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const linkClass =
  "font-semibold text-pink-strong underline decoration-pink-strong/30 underline-offset-4 hover:decoration-pink-strong";

/** Renders text containing [anchor](/path) links; dead links become text. */
function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, anchor, href] = match;
    const index = match.index ?? 0;
    parts.push(text.slice(last, index));
    parts.push(
      isLivePath(href.split("#")[0]) ? (
        <Link key={index} href={href} className={linkClass}>
          {anchor}
        </Link>
      ) : (
        anchor
      ),
    );
    last = index + whole.length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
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

function industryPhoto(slug: string) {
  const rel = `/assets/industries/${slug}.webp`;
  return fs.existsSync(nodePath.join(process.cwd(), "public", rel))
    ? rel
    : undefined;
}

const trustPoints = [
  "NDA signed before you share details",
  "Reply within 24 hours",
  "Your code, your repository, your store accounts",
];

function CtaButtons({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <div>
      <div className="flex flex-wrap gap-4">
        <Link
          href="/contact"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-pink-strong px-7 py-4 font-semibold text-white transition-colors hover:bg-hot-pink"
        >
          Get a Free Consultation
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </Link>
        <Link
          href="/contact"
          className={`inline-flex min-h-12 items-center rounded-full border px-7 py-4 font-semibold transition-colors ${
            tone === "dark"
              ? "border-cream/25 text-cream hover:border-cream"
              : "border-ink/20 text-ink hover:border-ink"
          }`}
        >
          Discuss Your App Idea
        </Link>
      </div>
      <ul
        className={`mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm ${
          tone === "dark" ? "text-cream/70" : "text-ink/65"
        }`}
      >
        {trustPoints.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 text-hot-pink" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DataTable({ table }: { table: PillarTable }) {
  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">{table.caption}</caption>
        <thead className="bg-ink text-cream">
          <tr>
            {table.columns.map((col) => (
              <th key={col} scope="col" className="px-4 py-3 font-semibold">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-t border-ink/10 align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th
                    key={i}
                    scope="row"
                    className="px-4 py-3 font-semibold text-ink"
                  >
                    <Rich text={cell} />
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 leading-relaxed text-ink/75">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LabelList({
  items,
  className = "",
}: {
  items: { label: string; text: string }[];
  className?: string;
}) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item.label} className="flex gap-3 leading-relaxed">
          <Check
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-pink-strong"
          />
          <span>
            <strong className="font-semibold text-ink">{item.label}</strong>{" "}
            <span className="text-ink/75">{item.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

const toc: [string, string][] = [
  ["services", "Services"],
  ["solutions", "Solutions"],
  ["native-vs-cross-platform", "Native vs cross-platform"],
  ["technologies", "Tech stack"],
  ["process", "Process"],
  ["industries", "Industries"],
  ["features", "Features"],
  ["cost", "Cost"],
  ["why-clickmasters", "Why us"],
  ["faq", "FAQ"],
];

export function MobileAppDevelopmentPillar({ page }: { page: LandingPage }) {
  const path = pagePath(page);
  const hub = sections[page.section];
  const url = `${site.url}${path}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Mobile App Development Services",
    serviceType: page.serviceType,
    description:
      "iOS, Android, Flutter and React Native app development, backend and API development, testing, deployment and maintenance.",
    url,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", name: "Businesses and startups" },
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main className="[&_h2[id]]:scroll-mt-28">
        {/* Hero */}
        <header className="bg-ink pt-32 pb-16 text-cream md:pt-40 md:pb-20">
          <Container>
            <Breadcrumbs
              trail={[
                { name: hub.label, path: hub.path },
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
            <div className="mt-10">
              <CtaButtons />
            </div>
          </Container>
        </header>

        {/* Jump links */}
        <nav
          aria-label="On this page"
          className="border-b border-ink/10 bg-white"
        >
          <Container>
            <ul className="flex gap-6 overflow-x-auto py-3 text-sm whitespace-nowrap">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-ink/70 underline-offset-4 hover:text-pink-strong hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>

        {/* Overview */}
        <section aria-labelledby="overview" className="py-20">
          <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <SectionHeading id="overview" kicker="Overview">
                {pillar.hero.heading}
              </SectionHeading>
              <div className="mt-6 space-y-5 text-base leading-8 text-ink/80">
                {pillar.hero.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
            <aside className="h-fit rounded-2xl border border-ink/10 bg-white p-7">
              <h3 className="font-display text-xl font-bold">
                {pillar.hero.expectHeading}
              </h3>
              <LabelList items={pillar.hero.expect} className="mt-5 text-sm" />
              <p className="mt-6 border-t border-ink/10 pt-5 text-sm leading-relaxed text-ink/75">
                {pillar.hero.cta}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-pink-strong px-6 py-3 font-semibold text-white transition-colors hover:bg-hot-pink"
              >
                Get a Free Consultation
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </aside>
          </Container>
        </section>

        {/* Services */}
        <section aria-labelledby="services" className="bg-white py-20">
          <Container>
            <SectionHeading
              id="services"
              kicker="Services"
              intro={pillar.services.intro}
            >
              {pillar.services.heading}
            </SectionHeading>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {pillar.services.items.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-ink/10 bg-cream p-7"
                >
                  <h3 className="font-display text-2xl font-bold">
                    {item.title}
                  </h3>
                  {item.body.map((p) => (
                    <p
                      key={p.slice(0, 40)}
                      className="mt-3 leading-relaxed text-ink/75"
                    >
                      <Rich text={p} />
                    </p>
                  ))}
                  {item.bullets ? (
                    <LabelList items={item.bullets} className="mt-5 text-sm" />
                  ) : null}
                  {item.link ? (
                    <p className="mt-auto pt-5 text-sm text-ink/75">
                      <Rich text={item.link} />
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* Problems (kept from the previous page) */}
        <section aria-labelledby="problems" className="py-20">
          <Container>
            <SectionHeading id="problems" kicker="Challenges we solve">
              {pillar.problems.heading}
            </SectionHeading>
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {pillar.problems.items.map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-ink/10 bg-white p-7"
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

        {/* Solutions */}
        <section aria-labelledby="solutions" className="bg-white py-20">
          <Container>
            <SectionHeading
              id="solutions"
              kicker="Solutions"
              intro={pillar.solutions.intro}
            >
              {pillar.solutions.heading}
            </SectionHeading>
            <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {pillar.solutions.items.map((item) => (
                <article
                  key={item.title}
                  className="border-t-2 border-ink pt-5"
                >
                  <h3 className="font-display text-xl font-bold">
                    {item.title}
                  </h3>
                  {item.body.map((p) => (
                    <p
                      key={p.slice(0, 40)}
                      className="mt-3 leading-relaxed text-ink/75"
                    >
                      <Rich text={p} />
                    </p>
                  ))}
                </article>
              ))}
            </div>
            <p className="mt-10 max-w-3xl leading-relaxed text-ink/75">
              <Rich text={pillar.solutions.outro} />
            </p>
          </Container>
        </section>

        {/* Native vs cross-platform */}
        <section aria-labelledby="native-vs-cross-platform" className="py-20">
          <Container>
            <SectionHeading
              id="native-vs-cross-platform"
              kicker="Choosing an approach"
              intro={pillar.comparison.intro}
            >
              {pillar.comparison.heading}
            </SectionHeading>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {pillar.comparison.options.map((o) => (
                <li
                  key={o.label}
                  className="rounded-2xl border border-ink/10 bg-white p-6 leading-relaxed text-ink/75"
                >
                  <strong className="font-display font-bold text-ink">
                    {o.label}
                  </strong>{" "}
                  {o.text}
                </li>
              ))}
            </ul>
            <DataTable table={pillar.comparison.table} />
            <div className="mt-8 max-w-3xl space-y-4 leading-relaxed text-ink/75">
              {pillar.comparison.after.map((p) => (
                <p key={p.slice(0, 40)}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          </Container>
        </section>

        {/* Tech stack */}
        <section aria-labelledby="technologies" className="bg-white py-20">
          <Container>
            <SectionHeading id="technologies" kicker="Technology">
              {pillar.techStack.heading}
            </SectionHeading>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/70">
              <Rich text={pillar.techStack.intro} />
            </p>
            <DataTable table={pillar.techStack.table} />
            <div className="mt-8 max-w-3xl space-y-4 leading-relaxed text-ink/75">
              {pillar.techStack.after.map((p) => (
                <p key={p.slice(0, 40)}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          </Container>
        </section>

        {/* Process */}
        <section aria-labelledby="process" className="bg-ink py-20 text-cream">
          <Container>
            <SectionHeading id="process" kicker="Process" tone="dark">
              {pillar.process.heading}
            </SectionHeading>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-cream/70 [&_a]:text-hot-pink">
              <Rich text={pillar.process.intro} />
            </p>
            <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pillar.process.steps.map((step, index) => (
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
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    <span className="font-semibold text-cream">
                      What happens:
                    </span>{" "}
                    {step.does}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    <span className="font-semibold text-cream">
                      What you receive:
                    </span>{" "}
                    {step.get}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-3xl leading-relaxed text-cream/75">
              {pillar.process.timeline}
            </p>
            <div className="mt-10">
              <CtaButtons />
            </div>
          </Container>
        </section>

        {/* Industries */}
        <section aria-labelledby="industries" className="py-20">
          <Container>
            <SectionHeading
              id="industries"
              kicker="Industries"
              intro={pillar.industries.intro}
            >
              {pillar.industries.heading}
            </SectionHeading>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pillar.industries.items.map((item) => (
                <li
                  key={item.slug}
                  className="group overflow-hidden rounded-2xl border border-ink/10 bg-white"
                >
                  <IndustryArt
                    slug={item.slug}
                    label={item.title}
                    image={industryPhoto(item.slug)}
                    compact
                    className="aspect-[16/9] w-full"
                  />
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/75">
                      <Rich text={item.body} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Features */}
        <section aria-labelledby="features" className="bg-white py-20">
          <Container>
            <SectionHeading
              id="features"
              kicker="Features"
              intro={pillar.features.intro}
            >
              {pillar.features.heading}
            </SectionHeading>
            <LabelList
              items={pillar.features.items}
              className="mt-10 grid gap-x-10 md:grid-cols-2 md:space-y-0 md:gap-y-4"
            />
          </Container>
        </section>

        {/* Cost */}
        <section aria-labelledby="cost" className="py-20">
          <Container>
            <SectionHeading id="cost" kicker="Cost" intro={pillar.cost.intro}>
              {pillar.cost.heading}
            </SectionHeading>
            <DataTable table={pillar.cost.table} />
            <div className="mt-8 max-w-3xl space-y-4 leading-relaxed text-ink/75">
              {pillar.cost.after.map((p) => (
                <p key={p.slice(0, 40)}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          </Container>
        </section>

        {/* Why us */}
        <section aria-labelledby="why-clickmasters" className="bg-white py-20">
          <Container>
            <SectionHeading
              id="why-clickmasters"
              kicker="Why ClickMasters"
              intro={pillar.whyUs.intro}
            >
              {pillar.whyUs.heading}
            </SectionHeading>
            <LabelList
              items={pillar.whyUs.items}
              className="mt-10 grid gap-x-10 md:grid-cols-2 md:space-y-0 md:gap-y-4"
            />
            <p className="mt-10 max-w-3xl leading-relaxed text-ink/75">
              <Rich text={pillar.whyUs.outro} />
            </p>
          </Container>
        </section>

        {/* FAQ: questions are H3 headings inside <summary>. */}
        <section aria-labelledby="faq" className="py-20">
          <Container className="max-w-4xl">
            <h2
              id="faq"
              className="font-display text-3xl font-extrabold text-ink md:text-4xl"
            >
              Frequently Asked Questions About Mobile App Development Services
            </h2>
            <div className="mt-8 space-y-3">
              {pillarFaqs.map((item) => {
                const link = faqLinks[item.q];
                return (
                  <details
                    key={item.q}
                    className="group rounded-2xl border-2 border-ink/10 bg-white"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left [&::-webkit-details-marker]:hidden">
                      <h3 className="font-display text-lg font-bold text-ink">
                        {item.q}
                      </h3>
                      <Plus
                        aria-hidden="true"
                        className="size-5 shrink-0 text-pink-strong transition-transform duration-300 group-open:rotate-45"
                      />
                    </summary>
                    <div className="px-5 pb-5 leading-relaxed text-ink/70">
                      <p>{item.a}</p>
                      {link && isLivePath(link[1]) ? (
                        <Link
                          href={link[1]}
                          className={`mt-3 inline-flex items-center gap-1 text-sm ${linkClass}`}
                        >
                          {link[0]}
                          <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                      ) : null}
                    </div>
                  </details>
                );
              })}
            </div>
            <FaqJsonLd items={pillarFaqs} />
          </Container>
        </section>

        {/* Final CTA */}
        <div className="pb-24">
          <Container>
            <section
              aria-labelledby="cta-heading"
              className="rounded-[2rem] bg-ink px-8 py-12 text-cream md:px-14 md:py-16"
            >
              <div className="max-w-3xl">
                <h2
                  id="cta-heading"
                  className="font-display text-3xl font-extrabold leading-tight md:text-4xl"
                >
                  {pillar.finalCta.heading}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-cream/70">
                  {pillar.finalCta.body}
                </p>
                <ul className="mt-6 space-y-2">
                  {pillar.finalCta.points.map((point) => (
                    <li key={point} className="flex items-center gap-3">
                      <Check
                        aria-hidden="true"
                        className="size-4 shrink-0 text-hot-pink"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <CtaButtons />
                </div>
                <p className="mt-8 text-cream/70">
                  Call{" "}
                  <a
                    href={`tel:${site.phoneTel}`}
                    className="font-semibold text-cream hover:text-hot-pink"
                  >
                    {site.phoneDisplay}
                  </a>{" "}
                  or email{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-semibold break-all text-cream hover:text-hot-pink"
                  >
                    {site.email}
                  </a>
                  .
                </p>
              </div>
            </section>
          </Container>
        </div>
      </main>

      {/* Sticky consultation button on mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/95 p-3 backdrop-blur md:hidden">
        <Link
          href="/contact"
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-pink-strong font-semibold text-white"
        >
          Get a Free Consultation
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <div className="pb-20 md:pb-0">
        <Footer />
      </div>
      <JsonLd data={serviceSchema} />
    </div>
  );
}
