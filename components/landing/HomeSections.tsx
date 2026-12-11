import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { IndustryArt } from "@/components/landing/IndustryArt";
import { iconFor } from "@/components/landing/nav-icons";
import { RichText } from "@/components/landing/rich-text";
import {
  capabilities,
  companyIntro,
  industries,
  moreIndustries,
  primaryServices,
  reasons,
  solutions,
  solutionsNote,
  type Card,
} from "@/components/landing/home-content";
import fs from "node:fs";
import path from "node:path";
import { hireSectionLive, liveLinks } from "@/content/pages";

/**
 * Homepage sections. Server components, no client JS. Copy lives in
 * ./home-content.ts (US homepage SEO rewrite, December 2026). Trust content
 * states only commitments the site already makes elsewhere (FAQ, contact
 * page); no client names, ratings or statistics are shown until verified
 * material exists.
 */

function Kicker({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.22em] ${
        dark ? "text-hot-pink" : "text-pink-strong"
      }`}
    >
      {children}
    </p>
  );
}

const wrap = "mx-auto w-full max-w-7xl px-6 lg:px-10";
const h2 =
  "mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl";

function ServiceIcon({ href }: { href: string }) {
  const Icon = iconFor(href);
  return (
    <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-pink-strong to-hot-pink text-white shadow-[0_10px_24px_-10px_color-mix(in_oklab,var(--color-hot-pink)_80%,transparent)]">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}

/* 2. Trust indicators ---------------------------------------------------- */
const commitments = [
  "Native Swift & Kotlin, or Flutter & React Native",
  "NDA signed before you share details",
  "App Store & Google Play release handled",
  "Post-launch support and maintenance plans",
  "Remote-first, working with US clients",
];

export function TrustBar() {
  return (
    <section
      aria-label="What every engagement includes"
      className="border-y border-ink/10 bg-white"
    >
      <ul
        className={`${wrap} grid gap-x-8 gap-y-3 py-6 text-sm font-medium text-ink/75 sm:grid-cols-2 lg:grid-cols-5`}
      >
        {commitments.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-pink-strong"
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 3. Company introduction ------------------------------------------------ */
export function CompanyIntro() {
  return (
    <section
      id="about-clickmasters"
      aria-labelledby="intro-heading"
      className="bg-cream py-24"
    >
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
        <div>
          <Kicker>Who we are</Kicker>
          <h2 id="intro-heading" className={`${h2} text-ink`}>
            Your Technology Partner for Mobile App Development
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink/70">
          {companyIntro.map((p) => (
            <p key={p.slice(0, 32)}>
              <RichText text={p} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4. Primary development services --------------------------------------- */
function ServiceCard({ card }: { card: Card }) {
  return (
    <li className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7 transition-colors hover:border-pink-strong/60">
      <ServiceIcon href={card.href} />
      <h3 className="mt-5 font-display text-xl font-bold text-ink">
        {card.title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink/70">{card.text}</p>
      <Link
        href={card.href}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pink-strong hover:underline"
      >
        Explore {card.title}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </li>
  );
}

export function CoreServices() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-ink/10 bg-cream pb-24"
    >
      <div className={`${wrap} pt-24`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <Kicker>Services</Kicker>
            <h2 id="services-heading" className={`${h2} text-ink`}>
              Mobile App Development Services
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">
              Whether you need a native app for one platform or a single product
              for both, our mobile application development services cover the
              full build: product planning, design, engineering, testing and
              launch. Start with the approach that fits your users, features and
              budget.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold text-ink hover:text-pink-strong"
          >
            View all mobile app development services
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {primaryServices.map((card) => (
            <ServiceCard key={card.href} card={card} />
          ))}
        </ul>
        <p className="mt-10 text-ink/70">
          <RichText text="Comparing platforms? Read [iOS vs Android development](/resources/ios-vs-android) and [Flutter vs React Native](/resources/flutter-vs-react-native) before you decide." />
        </p>
      </div>
    </section>
  );
}

/* 5. Specialist capabilities -------------------------------------------- */
export function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="bg-ink py-24 text-cream"
    >
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker dark>Capabilities</Kicker>
          <h2 id="capabilities-heading" className={h2}>
            Complete Mobile App Development Capabilities
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-cream/70">
            An app is more than its screens. These specialist services cover the
            design, backend, integrations, quality and long-term care that a
            successful product depends on, delivered by the same team or on
            their own.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="group flex h-full flex-col rounded-2xl border border-cream/10 bg-white/[0.03] p-6 transition-colors hover:border-hot-pink/60"
              >
                <ServiceIcon href={c.href} />
                <h3 className="mt-4 flex items-start justify-between gap-2 font-display text-lg font-bold">
                  {c.title}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-cream/35 group-hover:text-hot-pink"
                  />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">
                  {c.text}
                </p>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/services"
              className="flex h-full flex-col justify-center rounded-2xl bg-gradient-to-br from-pink-strong to-hot-pink p-6 font-display text-lg font-bold text-white"
            >
              Explore our complete development capabilities
              <ArrowRight aria-hidden="true" className="mt-3 size-5" />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* 6. Solutions ----------------------------------------------------------- */
export function SolutionsGrid() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="bg-white py-24"
    >
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker>Solutions</Kicker>
          <h2 id="solutions-heading" className={`${h2} text-ink`}>
            Mobile App Development Solutions for Different Business Needs
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            Services describe how we build; solutions describe what you&apos;re
            building. A marketplace, an on-demand service and an internal field
            app each need different architecture, workflows, integrations and
            user experiences, so each starts from a different first release.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="group flex h-full flex-col rounded-2xl bg-cream p-7 transition-colors hover:bg-ink hover:text-cream"
              >
                <ServiceIcon href={s.href} />
                <h3 className="mt-4 font-display text-xl font-bold">
                  {s.title}
                </h3>
                <span className="mt-3 flex-1 text-sm leading-relaxed opacity-75">
                  {s.text}
                </span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-pink-strong group-hover:text-hot-pink">
                  Learn more<span className="sr-only">: {s.title}</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-2xl border-2 border-dashed border-ink/15 p-7">
            <p className="leading-relaxed text-ink/70">
              <RichText text={solutionsNote} />
            </p>
            <Link
              href="/solutions"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-cream hover:bg-pink-strong"
            >
              Explore All Solutions
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* 7. Industries ---------------------------------------------------------- */
export function IndustriesGrid() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-cream py-24"
    >
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker>Industries</Kicker>
          <h2 id="industries-heading" className={`${h2} text-ink`}>
            Mobile App Development for Industry-Specific Business Needs
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            A healthcare app, a payments app and a delivery app face very
            different regulations, integrations and user expectations. We plan
            around those requirements from the first scoping conversation, so
            they shape the design instead of surprising you late in the build.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => {
            const rel = `/assets/industries/${ind.slug}.webp`;
            const image = fs.existsSync(path.join(process.cwd(), "public", rel))
              ? rel
              : undefined;
            return (
              <li key={ind.slug}>
                <Link
                  href={ind.href}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
                >
                  <IndustryArt
                    slug={ind.slug}
                    label={ind.title}
                    image={image}
                    className="aspect-[16/10] w-full"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="flex items-center justify-between gap-2 font-display text-lg font-bold text-ink">
                      {ind.title}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-ink/35 transition-transform group-hover:translate-x-0.5 group-hover:text-pink-strong"
                      />
                    </h3>
                    <span className="mt-1.5 text-sm leading-relaxed text-ink/65">
                      {ind.text}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="text-ink/70">
            <RichText text={moreIndustries} />
          </p>
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-semibold text-ink hover:bg-ink hover:text-cream"
          >
            Explore Industry-Specific Solutions
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 10. Why choose ClickMasters ------------------------------------------- */
export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="bg-cream py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.6fr]`}>
        <div>
          <Kicker>Why ClickMasters</Kicker>
          <h2 id="why-heading" className={`${h2} text-ink`}>
            Why Choose ClickMasters for Mobile App Development?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            A remote-first mobile app development team that plans honestly,
            builds in the open and stays involved after launch. You own the code
            and the infrastructure from day one.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-ink hover:text-pink-strong"
          >
            About ClickMasters
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {reasons.map((r) => (
            <li key={r.title} className="border-t-2 border-ink pt-5">
              <h3 className="font-display text-xl font-bold text-ink">
                {r.title}
              </h3>
              <p className="mt-2 leading-relaxed text-ink/70">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 11. Projects and case studies ----------------------------------------- */
// No verified, client-approved case studies exist yet (/case-studies is
// retired and returns 410), so this stays a short, honest introduction.
export function Projects() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="border-t border-ink/10 bg-white py-24"
    >
      <div
        className={`${wrap} grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end`}
      >
        <div className="max-w-3xl">
          <Kicker>Our work</Kicker>
          <h2 id="projects-heading" className={`${h2} text-ink`}>
            Mobile App Development Projects and Case Studies
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            Case studies will be published here once the businesses involved
            have approved them, with real screenshots and documented outcomes.
            We don&apos;t show mock projects, stock screenshots or invented
            results. If you&apos;d like to see work relevant to your app, ask
            during your consultation and we&apos;ll share what client
            confidentiality allows.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-pink-strong px-7 py-4 font-semibold text-white hover:bg-ink"
        >
          Discuss your project requirements
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}

/* 12. Cost & engagement models ----------------------------------------- */
export function Engagement() {
  const models = [
    {
      name: "Discovery & scoping",
      body: "Flows, integrations, platform recommendation and a phased plan. The basis for a reliable estimate.",
      href: "/resources/app-development-process",
      cta: "Our process",
    },
    {
      name: "Fixed-scope build",
      body: "A defined first release, designed, built, tested and submitted to the App Store and Google Play.",
      href: "/cost-pricing/cost-to-develop-an-app",
      cta: "What drives app cost",
    },
    {
      name: "Maintenance & support",
      body: "Monthly plans for OS updates, SDK and policy changes, monitoring, fixes and small improvements.",
      href: "/services/app-lifecycle/app-maintenance",
      cta: "App maintenance",
    },
    ...(hireSectionLive
      ? [
          {
            name: "Dedicated developers",
            body: "Mobile engineers or a full team working inside your roadmap and tools.",
            href: "/hire-developers",
            cta: "Hiring options",
          },
        ]
      : []),
  ].filter((m) => liveLinks([m.href]).length > 0);

  return (
    <section
      aria-labelledby="engagement-heading"
      className="bg-ink py-24 text-cream"
    >
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker dark>Cost & engagement</Kicker>
          <h2
            id="engagement-heading"
            className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl"
          >
            App development cost and engagement models
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-cream/70">
            App cost depends on platforms, features, integrations and design
            depth. We quote in USD after scoping, and split larger products into
            phases so the first release ships sooner.
          </p>
        </div>
        <ul
          className={`mt-12 grid gap-5 md:grid-cols-2 ${models.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
        >
          {models.map((m) => (
            <li
              key={m.name}
              className="flex flex-col rounded-3xl border border-cream/10 bg-white/[0.03] p-7"
            >
              <h3 className="font-display text-xl font-bold">{m.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-cream/70">
                {m.body}
              </p>
              <Link
                href={m.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-hot-pink hover:underline"
              >
                {m.cta}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/cost-pricing"
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 font-semibold hover:border-cream"
        >
          Read the mobile app development cost guide
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
