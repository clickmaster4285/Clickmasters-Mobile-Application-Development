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
import { pagePath, sections, type ResourcePage } from "@/content/pages";
import { site } from "@/lib/site";

export const RESOURCES_PUBLISHED = "2026-12-09";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Template for /resources/* articles (process, comparisons, trends, FAQ). */
export function ResourceTemplate({ page }: { page: ResourcePage }) {
  const path = pagePath(page);
  const url = `${site.url}${path}`;
  const words = [
    ...page.intro,
    ...page.sections.flatMap((s) => [
      ...(s.paragraphs ?? []),
      ...(s.bullets ?? []),
    ]),
  ]
    .join(" ")
    .split(/\s+/).length;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: page.h1,
    description: page.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: RESOURCES_PUBLISHED,
    dateModified: RESOURCES_PUBLISHED,
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    image: `${site.url}/og-image.png`,
    inLanguage: "en-US",
    wordCount: words,
    isPartOf: { "@id": `${site.url}/#website` },
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <header className="bg-ink pt-32 pb-16 text-cream md:pt-40">
          <Container className="max-w-4xl">
            <Breadcrumbs
              trail={[
                { name: sections.resources.label, path: "/resources" },
                { name: page.navLabel, path },
              ]}
            />
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-hot-pink">
              {page.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance md:text-6xl">
              {page.h1}
            </h1>
            <p className="mt-6 text-sm text-cream/60">
              By {site.name} · Updated{" "}
              <time dateTime={RESOURCES_PUBLISHED}>December 9, 2026</time>
            </p>
          </Container>
        </header>

        <article className="py-16">
          <Container className="max-w-4xl">
            <div className="space-y-5 text-lg leading-8 text-ink/80">
              {page.intro.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>

            <nav
              aria-label="Contents"
              className="mt-10 rounded-2xl border border-ink/10 bg-white p-6"
            >
              <p className="font-display font-bold">Contents</p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-ink/70">
                {page.sections.map((s) => (
                  <li key={s.heading}>
                    <a
                      href={`#${slugify(s.heading)}`}
                      className="hover:text-pink-strong hover:underline"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {page.sections.map((s) => (
              <section key={s.heading} className="mt-14">
                <h2
                  id={slugify(s.heading)}
                  className="scroll-mt-28 font-display text-3xl font-extrabold leading-tight"
                >
                  {s.heading}
                </h2>
                {s.paragraphs?.map((p) => (
                  <p
                    key={p.slice(0, 40)}
                    className="mt-5 text-base leading-8 text-ink/80"
                  >
                    {p}
                  </p>
                ))}
                {s.bullets?.length ? (
                  <ul className="mt-5 list-disc space-y-2 pl-6 leading-7 text-ink/80 marker:text-pink-strong">
                    {s.bullets.map((b) => (
                      <li key={b.slice(0, 40)}>{b}</li>
                    ))}
                  </ul>
                ) : null}
                {s.table ? (
                  <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
                    <table className="w-full min-w-[560px] text-left text-sm">
                      <caption className="px-5 pt-4 text-left text-sm font-semibold text-ink/70">
                        {s.table.caption}
                      </caption>
                      <thead>
                        <tr className="border-b border-ink/10">
                          {s.table.columns.map((c) => (
                            <th
                              key={c}
                              scope="col"
                              className="px-5 py-3 font-display font-bold text-ink"
                            >
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((row) => (
                          <tr
                            key={row.join("|").slice(0, 60)}
                            className="border-b border-ink/5 last:border-0 align-top"
                          >
                            {row.map((cell, i) =>
                              i === 0 ? (
                                <th
                                  key={i}
                                  scope="row"
                                  className="px-5 py-3 font-semibold text-ink"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td key={i} className="px-5 py-3 text-ink/75">
                                  {cell}
                                </td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
            ))}

            <PageFaq
              items={page.faqs}
              heading={
                page.slug === "faqs"
                  ? "Questions and answers"
                  : `${page.navLabel}: frequently asked questions`
              }
              className="mt-16"
            />

            <section aria-labelledby="related" className="mt-16">
              <SectionHeading id="related">Keep reading</SectionHeading>
              <LinkCards
                paths={[...page.related, ...page.guides]}
                columns={2}
              />
            </section>
          </Container>
        </article>

        <div className="pb-24">
          <Container>
            <CtaBand heading={page.cta.heading} body={page.cta.body} />
          </Container>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(article).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
