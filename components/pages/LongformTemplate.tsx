import Link from "next/link";
import { preload } from "react-dom";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { Container } from "@/components/pages/blocks";
import { FaqJsonLd } from "@/components/seo/StructuredData";
import { iconFor } from "@/components/landing/nav-icons";
import { isLivePath, sections } from "@/content/pages";
import {
  LINK,
  stripLinks,
  type Block,
  type Card,
  type LabelText,
  type LongformHead,
  type LongformPage,
  type LongformSection,
  type Photo,
  type ServiceCategory,
} from "@/content/pages/longform";
import { site } from "@/lib/site";

/**
 * Template for long-form cluster pages built from block content
 * (content/pages/longform.ts). Server-rendered; no client JS beyond the
 * navbar. Title, description, OG tags and the H1 come from the page's
 * LandingPage entry so the nav, sitemap and keyword checks keep working.
 */

type Tone = "cream" | "white" | "dark";

const toneClass: Record<Tone, string> = {
  cream: "bg-cream text-ink",
  white: "bg-white text-ink",
  dark: "bg-ink text-cream",
};

/** Text with [anchor](/path) links; links to non-live pages become text. */
function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, anchor, href] = match;
    const index = match.index ?? 0;
    parts.push(text.slice(last, index));
    parts.push(
      isLivePath(href.split("#")[0]) ? (
        <Link
          key={index}
          href={href}
          className="rich-link font-semibold text-pink-strong underline decoration-current/30 underline-offset-4 hover:decoration-current"
        >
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

function Img({
  photo,
  className = "",
  priority = false,
}: {
  photo: Photo;
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- images are unoptimized site-wide
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`h-auto w-full object-cover ${className}`}
    />
  );
}

function Ctas({
  primaryLabel = "Get a Free Consultation",
  secondaryLabel,
  secondaryHref = "/contact",
  trust,
  tone,
}: {
  primaryLabel?: string;
  secondaryLabel: string;
  secondaryHref?: string;
  trust: string[];
  tone: Tone;
}) {
  const dark = tone === "dark";
  return (
    <div>
      <div className="flex flex-wrap gap-4">
        <Link
          href="/contact"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-pink-strong px-7 py-4 font-semibold text-white transition-colors hover:bg-hot-pink"
        >
          {primaryLabel}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </Link>
        <Link
          href={secondaryHref}
          className={`inline-flex min-h-12 items-center rounded-full border px-7 py-4 font-semibold transition-colors ${
            dark
              ? "border-cream/25 text-cream hover:border-cream"
              : "border-ink/20 text-ink hover:border-ink"
          }`}
        >
          {secondaryLabel}
        </Link>
      </div>
      <ul
        className={`mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm ${
          dark ? "text-cream/70" : "text-ink/65"
        }`}
      >
        {trust.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 text-hot-pink" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LabelList({
  items,
  columns = 1,
  tone,
}: {
  items: LabelText[];
  columns?: 1 | 2;
  tone: Tone;
}) {
  const dark = tone === "dark";
  return (
    <ul
      className={`mt-6 grid gap-4 ${columns === 2 ? "md:grid-cols-2 md:gap-x-10" : ""}`}
    >
      {items.map((item) => (
        <li key={item.text.slice(0, 40)} className="flex gap-3 leading-relaxed">
          <Check
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-pink-strong"
          />
          <span className={dark ? "text-cream/75" : "text-ink/75"}>
            {item.label ? (
              <strong
                className={`font-semibold ${dark ? "text-cream" : "text-ink"}`}
              >
                {item.label}
              </strong>
            ) : null}{" "}
            <Rich text={item.text} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function CardGrid({ items, columns = 2 }: { items: Card[]; columns?: 2 | 3 }) {
  return (
    <div
      className={`mt-10 grid gap-6 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {items.map((card) => {
        const href =
          card.href && isLivePath(card.href.split("#")[0]) ? card.href : null;
        return (
          <article
            key={card.title}
            id={card.id}
            className={`group flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white text-ink ${href ? "transition hover:-translate-y-1 hover:border-pink-strong/40 hover:shadow-xl" : ""}`}
          >
            {card.image ? (
              href ? (
                <Link
                  href={href}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block overflow-hidden"
                >
                  <Img photo={card.image} />
                </Link>
              ) : (
                <Img photo={card.image} />
              )
            ) : null}
            <div className="flex flex-1 flex-col p-7">
              <h3 className="font-display text-2xl font-bold">
                {href ? (
                  <Link
                    href={href}
                    className="transition-colors hover:text-pink-strong"
                  >
                    {card.title}
                  </Link>
                ) : (
                  card.title
                )}
              </h3>
              {card.body.map((p) => (
                <p
                  key={p.slice(0, 40)}
                  className="mt-3 leading-relaxed text-ink/75"
                >
                  <Rich text={p} />
                </p>
              ))}
              {card.bullets ? (
                <div className="text-sm">
                  <LabelList items={card.bullets} tone="white" />
                </div>
              ) : null}
              {card.link ? (
                <p
                  className={`${href ? "" : "mt-auto "}pt-5 text-sm text-ink/75`}
                >
                  <Rich text={card.link} />
                </p>
              ) : null}
              {href ? (
                <div className="mt-auto pt-6">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-pink-strong"
                  >
                    {card.hrefLabel ?? "Learn more"}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function DataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border border-ink/10 bg-white text-ink">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-ink text-cream">
          <tr>
            {columns.map((col) => (
              <th key={col} scope="col" className="px-4 py-3 font-semibold">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-ink/10 align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 font-semibold">
                    <Rich text={cell} />
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 leading-relaxed text-ink/75">
                    <Rich text={cell} />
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

/** Layer diagram: one native stack vs two shared-codebase stacks. */
function NativeVsCrossPlatformIos({ caption }: { caption: string }) {
  const stacks: {
    name: string;
    layers: string[];
    targets: string[];
    accent: boolean;
  }[] = [
    {
      name: "Native iOS",
      layers: [
        "Your app code (Swift)",
        "SwiftUI / UIKit",
        "Apple SDKs (HealthKit, StoreKit, WidgetKit…)",
      ],
      targets: ["iPhone", "iPad", "Apple Watch"],
      accent: true,
    },
    {
      name: "Flutter",
      layers: [
        "Your app code (Dart)",
        "Flutter engine draws its own widgets",
        "Plugins / platform channels to Apple SDKs",
      ],
      targets: ["iOS", "Android", "Web"],
      accent: false,
    },
    {
      name: "React Native",
      layers: [
        "Your app code (TypeScript)",
        "React Native renders native components",
        "Native modules to Apple SDKs",
      ],
      targets: ["iOS", "Android"],
      accent: false,
    },
  ];
  return (
    <figure className="mt-10">
      <div className="grid gap-5 md:grid-cols-3">
        {stacks.map((stack) => (
          <div
            key={stack.name}
            className={`rounded-2xl border p-5 ${
              stack.accent
                ? "border-pink-strong/40 bg-pink-strong/5"
                : "border-ink/10 bg-cream"
            }`}
          >
            <p className="font-display text-lg font-bold">{stack.name}</p>
            <ol className="mt-4 space-y-2 text-sm">
              {stack.layers.map((layer, i) => (
                <li
                  key={layer}
                  className={`rounded-lg px-3 py-2 ${
                    i === 0
                      ? "bg-ink text-cream"
                      : "border border-ink/10 bg-white text-ink/80"
                  }`}
                >
                  {layer}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-ink/50">
              Ships to
            </p>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm">
              {stack.targets.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-white px-3 py-1 text-ink/80 ring-1 ring-ink/10"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-ink/60">{caption}</figcaption>
    </figure>
  );
}

/** One service card; the title is the link and the whole card is clickable. */
function ServiceCard({
  service,
  featured = false,
  dark,
}: {
  service: ServiceCategory["services"][number];
  featured?: boolean;
  dark: boolean;
}) {
  const Icon = iconFor(service.href);
  return (
    <article
      className={`group relative flex h-full flex-col rounded-2xl border p-7 transition-colors focus-within:ring-2 focus-within:ring-hot-pink/60 ${
        featured
          ? "border-hot-pink/30 bg-gradient-to-br from-pink-strong/[0.18] via-white/[0.03] to-electric/[0.14] hover:border-hot-pink/60 lg:flex-row lg:items-center lg:gap-8"
          : dark
            ? "border-cream/10 bg-white/[0.03] hover:border-hot-pink/40 hover:bg-white/[0.05]"
            : "border-ink/10 bg-white hover:border-pink-strong/40"
      }`}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-xl transition-colors ${
          featured
            ? "size-14 bg-gradient-to-br from-pink-strong to-electric text-white"
            : dark
              ? "size-11 bg-white/[0.06] text-hot-pink ring-1 ring-white/10 group-hover:bg-pink-strong group-hover:text-white"
              : "size-11 bg-pink-strong/10 text-pink-strong group-hover:bg-pink-strong group-hover:text-white"
        }`}
      >
        <Icon aria-hidden="true" className={featured ? "size-6" : "size-5"} />
      </span>
      <div className={`min-w-0 flex-1 ${featured ? "mt-5 lg:mt-0" : ""}`}>
        {featured ? (
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-hot-pink">
            Core service
          </p>
        ) : null}
        <h4
          className={`font-display font-bold ${featured ? "mt-1 text-2xl md:text-3xl" : "mt-5 text-xl"}`}
        >
          <Link
            href={service.href}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
          >
            {service.title}
          </Link>
        </h4>
        <p
          className={`mt-3 leading-relaxed ${featured ? "max-w-3xl" : "text-sm"} ${
            dark ? "text-cream/70" : "text-ink/70"
          }`}
        >
          {service.body}
        </p>
      </div>
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold ${
          dark ? "text-hot-pink" : "text-pink-strong"
        } ${featured ? "mt-6 lg:mt-0" : "mt-auto pt-6"}`}
      >
        Explore service
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}

/**
 * Services catalog: each category with its cards. The first category's
 * first service is featured full width. Small categories after the second
 * share one row, sized by card count so every card keeps the same width.
 */
function ServiceCatalog({
  categories,
  tone,
}: {
  categories: ServiceCategory[];
  tone: Tone;
}) {
  const dark = tone === "dark";
  const wide = categories.slice(0, 2);
  const compact = categories.slice(2);
  const header = (
    category: ServiceCategory,
    index: number,
    stacked: boolean,
  ) => (
    <div
      className={`border-b pb-5 ${dark ? "border-cream/10" : "border-ink/10"} ${
        stacked ? "" : "lg:flex lg:items-end lg:justify-between lg:gap-10"
      }`}
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hot-pink">
          Category {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">
          {category.href ? (
            <Link
              href={category.href}
              className={`group/cat inline-flex items-center gap-2 transition-colors ${
                dark ? "hover:text-hot-pink" : "hover:text-pink-strong"
              }`}
            >
              {category.label}
              <ArrowRight
                aria-hidden="true"
                className="size-5 transition-transform group-hover/cat:translate-x-1"
              />
            </Link>
          ) : (
            category.label
          )}
        </h3>
      </div>
      <p
        className={`mt-3 max-w-xl text-sm leading-relaxed lg:mt-0 ${
          stacked ? "lg:mt-3" : ""
        } ${dark ? "text-cream/65" : "text-ink/65"}`}
      >
        {category.intro}
      </p>
    </div>
  );
  return (
    <div className="mt-6">
      {wide.map((category, index) => (
        <div key={category.id} id={category.id} className="mt-14 scroll-mt-28">
          {header(category, index, false)}
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {category.services.map((service, i) => {
              const featured = index === 0 && i === 0;
              return (
                <li
                  key={service.href}
                  className={featured ? "md:col-span-2 lg:col-span-3" : ""}
                >
                  <ServiceCard
                    service={service}
                    featured={featured}
                    dark={dark}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {compact.length ? (
        <div
          className="mt-14 grid gap-x-5 gap-y-14 lg:grid-cols-[var(--cols)] lg:grid-rows-[auto_auto] lg:gap-y-6"
          style={
            {
              "--cols": compact.map((c) => `${c.services.length}fr`).join(" "),
            } as React.CSSProperties
          }
        >
          {compact.map((category, i) => (
            <div
              key={category.id}
              id={category.id}
              // Subgrid keeps the headers (row 1) and cards (row 2) aligned
              // across categories whose intros wrap to different heights.
              className="scroll-mt-28 lg:row-span-2 lg:grid lg:grid-rows-subgrid"
            >
              {header(category, i + wide.length, true)}
              <ul
                className="mt-6 grid gap-5 md:grid-cols-2 lg:mt-0 lg:grid-cols-[var(--cards)]"
                style={
                  {
                    "--cards": `repeat(${category.services.length}, minmax(0, 1fr))`,
                  } as React.CSSProperties
                }
              >
                {category.services.map((service) => (
                  <li key={service.href}>
                    <ServiceCard service={service} dark={dark} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function BlockView({
  block,
  tone,
  page,
}: {
  block: Block;
  tone: Tone;
  page: LongformPage;
}) {
  const dark = tone === "dark";
  switch (block.type) {
    case "p":
      return (
        <p
          className={`mt-5 max-w-3xl leading-relaxed ${
            block.lead ? "text-lg" : ""
          } ${dark ? "text-cream/75" : "text-ink/75"}`}
        >
          <Rich text={block.text} />
        </p>
      );
    case "list":
      return (
        <LabelList items={block.items} columns={block.columns} tone={tone} />
      );
    case "cards":
      return <CardGrid items={block.items} columns={block.columns} />;
    case "steps":
      return (
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((step, index) => (
            <li
              key={step.title}
              className={`rounded-2xl border p-7 ${
                dark
                  ? "border-cream/10 bg-white/[0.03]"
                  : "border-ink/10 bg-white"
              }`}
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-pink-strong font-display text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">
                {step.title}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${dark ? "text-cream/70" : "text-ink/70"}`}
              >
                <Rich text={step.body} />
              </p>
              {step.output ? (
                <p
                  className={`mt-3 text-sm leading-relaxed ${dark ? "text-cream/70" : "text-ink/70"}`}
                >
                  <span
                    className={`font-semibold ${dark ? "text-cream" : "text-ink"}`}
                  >
                    Output:
                  </span>{" "}
                  {step.output}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <DataTable
          caption={block.caption}
          columns={block.columns}
          rows={block.rows}
        />
      );
    case "image":
      return (
        <figure className="mt-10">
          <Img
            photo={block.photo}
            className="rounded-2xl border border-ink/10"
          />
          {block.caption ? (
            <figcaption
              className={`mt-3 text-sm ${dark ? "text-cream/60" : "text-ink/60"}`}
            >
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "diagram":
      return <NativeVsCrossPlatformIos caption={block.caption} />;
    case "services":
      return <ServiceCatalog categories={block.categories} tone={tone} />;
    case "cta":
      return (
        <div
          className={`mt-10 ${block.text ? "rounded-2xl border p-7 " + (dark ? "border-cream/10" : "border-ink/10 bg-white") : ""}`}
        >
          {block.text ? (
            <p
              className={`mb-6 max-w-3xl text-lg font-semibold ${dark ? "text-cream" : "text-ink"}`}
            >
              {block.text}
            </p>
          ) : null}
          <Ctas
            primaryLabel={block.primaryLabel}
            secondaryLabel={
              block.secondaryLabel ?? page.finalCta.secondaryLabel
            }
            secondaryHref={block.secondaryHref ?? page.finalCta.secondaryHref}
            trust={page.hero.trust}
            tone={tone}
          />
        </div>
      );
  }
}

function SectionView({
  section,
  page,
}: {
  section: LongformSection;
  page: LongformPage;
}) {
  const tone = section.tone ?? "cream";
  const dark = tone === "dark";
  // With an aside photo, the opening lead paragraph sits beside the image.
  const [first, ...rest] = section.blocks;
  const splitLead = section.aside && first?.type === "p";
  const heading = (
    <>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.2em] ${
          dark ? "text-hot-pink" : "text-pink-strong"
        }`}
      >
        {section.kicker}
      </p>
      <h2
        id={section.id}
        className="mt-2 max-w-3xl scroll-mt-28 font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl"
      >
        {section.heading}
      </h2>
    </>
  );
  return (
    <section
      aria-labelledby={section.id}
      className={`py-20 ${toneClass[tone]} ${dark ? "[&_.rich-link]:text-hot-pink" : ""}`}
    >
      <Container>
        {section.aside ? (
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              {heading}
              {splitLead ? (
                <BlockView block={first} tone={tone} page={page} />
              ) : null}
            </div>
            <Img photo={section.aside} className="rounded-2xl" />
          </div>
        ) : (
          heading
        )}
        {(splitLead ? rest : section.blocks).map((block, i) => (
          <BlockView key={i} block={block} tone={tone} page={page} />
        ))}
      </Container>
    </section>
  );
}

export function LongformTemplate({
  page,
  content,
}: {
  page: LongformHead;
  content: LongformPage;
}) {
  const hub = sections[page.section];
  // A hub page (/services) is its own section root: one breadcrumb level.
  const trail = [
    { name: hub.label, path: hub.path },
    ...(content.parents ?? []),
    { name: content.breadcrumbName ?? page.navLabel, path: content.path },
  ].filter((item, i, all) => all.findIndex((x) => x.path === item.path) === i);
  const itemList = content.schema.itemList
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: content.schema.name,
        itemListElement: content.schema.itemList.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${site.url}${item.path}`,
          name: item.name,
        })),
      }
    : null;
  const url = `${site.url}${content.path}`;
  const heroImage = content.hero.image;
  if (heroImage) preload(heroImage.src, { as: "image", fetchPriority: "high" });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: content.schema.name,
    serviceType: content.schema.serviceType,
    description: content.schema.description,
    url,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", name: "Businesses and startups" },
    ...(content.schema.image
      ? { image: `${site.url}${content.schema.image}` }
      : {}),
    ...(content.schema.parent
      ? {
          isRelatedTo: [content.schema.parent].flat().map((p) => ({
            "@type": "Service",
            name: p.name,
            url: `${site.url}${p.path}`,
          })),
        }
      : {}),
  };
  const toc = content.sections.map((s) => [s.id, s.kicker] as const);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <header className="bg-ink pt-32 pb-16 text-cream md:pt-40 md:pb-20">
          <Container
            className={
              heroImage
                ? "grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]"
                : ""
            }
          >
            <div>
              <Breadcrumbs trail={trail} />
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
                <Ctas
                  primaryLabel={content.hero.cta?.primaryLabel}
                  secondaryLabel={
                    content.hero.cta?.secondaryLabel ??
                    content.finalCta.secondaryLabel
                  }
                  secondaryHref={
                    content.hero.cta?.secondaryHref ??
                    content.finalCta.secondaryHref
                  }
                  trust={content.hero.trust}
                  tone="dark"
                />
              </div>
            </div>
            {heroImage ? (
              <Img
                photo={heroImage}
                priority
                className="rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]"
              />
            ) : null}
          </Container>
        </header>

        <nav
          aria-label="On this page"
          className="border-b border-ink/10 bg-white"
        >
          <Container>
            <ul className="flex gap-6 overflow-x-auto py-3 text-sm whitespace-nowrap">
              {[
                ...toc,
                ...(content.faqs.length ? [["faq", "FAQ"] as const] : []),
              ].map(([id, label]) => (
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

        {content.sections.map((section) => (
          <SectionView key={section.id} section={section} page={content} />
        ))}

        {/* FAQ section and FAQPage schema only when the page has FAQs. */}
        {content.faqs.length ? (
          <section aria-labelledby="faq" className="bg-cream py-20">
            <Container className="max-w-4xl">
              <h2
                id="faq"
                className="scroll-mt-28 font-display text-3xl font-extrabold text-ink md:text-4xl"
              >
                {content.faqHeading}
              </h2>
              <div className="mt-8 space-y-3">
                {content.faqs.map((item) => (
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
                    <p className="px-5 pb-5 leading-relaxed text-ink/70">
                      <Rich text={item.a} />
                    </p>
                  </details>
                ))}
              </div>
              <FaqJsonLd
                items={content.faqs.map((f) => ({
                  q: f.q,
                  a: stripLinks(f.a),
                }))}
              />
            </Container>
          </section>
        ) : null}

        <div className="bg-cream pb-24">
          <Container>
            <section
              aria-labelledby="cta-heading"
              className={`overflow-hidden rounded-[2rem] bg-ink text-cream ${
                content.finalCta.image ? "grid lg:grid-cols-[1.3fr_1fr]" : ""
              }`}
            >
              <div className="px-8 py-12 md:px-14 md:py-16">
                <h2
                  id="cta-heading"
                  className="font-display text-3xl font-extrabold leading-tight md:text-4xl"
                >
                  {content.finalCta.heading}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-cream/70">
                  {content.finalCta.body}
                </p>
                <ul className="mt-6 space-y-2">
                  {content.finalCta.points.map((point) => (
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
                  <Ctas
                    primaryLabel={content.finalCta.primaryLabel}
                    secondaryLabel={content.finalCta.secondaryLabel}
                    secondaryHref={content.finalCta.secondaryHref}
                    trust={[]}
                    tone="dark"
                  />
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
              {content.finalCta.image ? (
                <Img
                  photo={content.finalCta.image}
                  className="hidden h-full lg:block"
                />
              ) : null}
            </section>
          </Container>
        </div>
      </main>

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
      {itemList ? <JsonLd data={itemList} /> : null}
    </div>
  );
}
