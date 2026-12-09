import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { Container, CtaBand } from "@/components/pages/blocks";
import { getGuide, guides } from "@/content/guides";
import { formatGuideDate, guideDates } from "@/content/guides/dates";
import { publishedResources, pagePath } from "@/content/pages";
import { RESOURCES_PUBLISHED } from "@/components/pages/ResourceTemplate";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/blog",
    "Mobile App Development Blog | ClickMasters",
    "Articles on building, pricing and launching iOS, Android and cross-platform apps, written for founders and product teams planning a mobile app.",
  );
}

type Entry = {
  path: string;
  title: string;
  description: string;
  date: string;
  topic: string;
};

export default function BlogPage() {
  const entries: Entry[] = [
    ...guides.map((guide) => ({
      path: guide.path,
      title: guide.h1,
      description: guide.description,
      date: guideDates(guide.path).updated,
      topic:
        guide.kind === "hub"
          ? "Guide"
          : (getGuide(guide.hubPath)?.h1 ?? "Industry guide"),
    })),
    ...publishedResources.map((page) => ({
      path: pagePath(page),
      title: page.h1,
      description: page.description,
      date: RESOURCES_PUBLISHED,
      topic: "Resources",
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <header className="bg-ink pt-32 pb-16 text-cream md:pt-40">
          <Container>
            <Breadcrumbs trail={[{ name: "Blog", path: "/blog" }]} />
            <h1 className="mt-10 font-display text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">
              Mobile app development blog
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75">
              Articles and guides from the ClickMasters team on scoping,
              building, pricing and releasing mobile apps.
            </p>
          </Container>
        </header>
        <section aria-label="Articles" className="py-16">
          <Container>
            <ul className="grid gap-5 md:grid-cols-2">
              {entries.map((entry) => (
                <li key={entry.path}>
                  <article className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-strong">
                      {entry.topic}
                    </p>
                    <h2 className="mt-3 font-display text-xl font-bold">
                      <Link
                        href={entry.path}
                        className="hover:text-pink-strong"
                      >
                        {entry.title}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                      {entry.description}
                    </p>
                    <p className="mt-5 text-xs text-ink/55">
                      Updated{" "}
                      <time dateTime={entry.date}>
                        {formatGuideDate(entry.date)}
                      </time>
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          </Container>
        </section>
        <div className="pb-24">
          <Container>
            <CtaBand
              heading="Planning an app?"
              body="Send the flows, platforms and integrations. We will reply with a scoped first release."
            />
          </Container>
        </div>
      </main>
      <Footer />
    </div>
  );
}
