import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { IndustryArt } from "@/components/landing/IndustryArt";
import { iconFor } from "@/components/landing/nav-icons";
import fs from "node:fs";
import path from "node:path";
import {
  hireSectionLive,
  liveLinks,
  pagePath,
  pagesIn,
  labelFor,
} from "@/content/pages";

/**
 * Homepage sections added for the US SEO architecture. Server components,
 * no client JS. Trust content states only commitments the site already
 * makes elsewhere (FAQ, contact page); no client names, ratings or
 * statistics are shown until verified material exists.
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

/* 3. Core services ------------------------------------------------------- */
const coreServiceSlugs = [
  "mobile-app-development",
  "custom-app-development",
  "mobile-app-design",
  "backend-development",
  "api-development",
  "mobile-app-testing",
  "app-maintenance",
  "app-modernization",
];

export function CoreServices() {
  const services = pagesIn("services");
  const core = coreServiceSlugs
    .map((slug) => services.find((page) => page.slug === slug))
    .filter((page) => page !== undefined);
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-cream py-24"
    >
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <Kicker>Services</Kicker>
            <h2
              id="services-heading"
              className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl"
            >
              Mobile app development services, end to end
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">
              One team for product design, the app itself, the backend and
              integrations behind it, testing, store release and the maintenance
              that keeps it working after launch.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold text-ink hover:text-pink-strong"
          >
            All mobile app development services
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {core.map((page) => (
            <li key={page.slug}>
              <Link
                href={pagePath(page)}
                className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition-colors hover:border-pink-strong/60"
              >
                <ServiceIcon href={pagePath(page)} />
                <span className="mt-4 flex items-start justify-between gap-2 font-display text-lg font-bold text-ink">
                  {page.navLabel}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-ink/35 group-hover:text-pink-strong"
                  />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-ink/65">
                  {page.navBlurb}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 4. iOS, Android & cross-platform -------------------------------------- */
const platforms = [
  {
    name: "iOS",
    href: "/services/ios-app-development",
    lead: "Native iPhone and iPad apps in Swift and SwiftUI.",
    points: [
      "HealthKit, Apple Pay, widgets, Live Activities",
      "TestFlight builds from early sprints",
      "App Store review prepared with the binary",
    ],
  },
  {
    name: "Android",
    href: "/services/android-app-development",
    lead: "Native Android apps in Kotlin and Jetpack Compose.",
    points: [
      "Device range chosen up front",
      "Play tracks: internal, closed, production",
      "Target SDK kept current",
    ],
  },
  {
    name: "Cross-platform",
    href: "/services/cross-platform-app-development",
    lead: "One codebase for both stores with Flutter or React Native.",
    points: [
      "Shared UI and business logic",
      "Native modules only where needed",
      "Two store releases still planned",
    ],
  },
];

export function Platforms() {
  return (
    <section
      aria-labelledby="platforms-heading"
      className="bg-ink py-24 text-cream"
    >
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker dark>Platforms</Kicker>
          <h2
            id="platforms-heading"
            className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl"
          >
            iOS, Android and cross-platform app development
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-cream/70">
            We recommend the platform approach after we understand your users,
            the device features you need and your launch plan, not before.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {platforms.map((p) => (
            <li
              key={p.name}
              className="flex flex-col rounded-3xl border border-cream/10 bg-white/[0.03] p-8"
            >
              <h3 className="font-display text-2xl font-extrabold">{p.name}</h3>
              <p className="mt-3 text-cream/75">{p.lead}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm text-cream/70">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-hot-pink"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={p.href}
                className="mt-8 inline-flex items-center gap-2 font-semibold text-hot-pink hover:underline"
              >
                {labelFor(p.href)}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-cream/70">
          Comparing options? Read{" "}
          <Link
            href="/resources/ios-vs-android"
            className="font-semibold text-cream underline underline-offset-4 hover:text-hot-pink"
          >
            iOS vs Android development
          </Link>{" "}
          and{" "}
          <Link
            href="/resources/flutter-vs-react-native"
            className="font-semibold text-cream underline underline-offset-4 hover:text-hot-pink"
          >
            Flutter vs React Native
          </Link>
          , or see our{" "}
          <Link
            href="/services/flutter-app-development"
            className="font-semibold text-cream underline underline-offset-4 hover:text-hot-pink"
          >
            Flutter
          </Link>{" "}
          and{" "}
          <Link
            href="/services/react-native-app-development"
            className="font-semibold text-cream underline underline-offset-4 hover:text-hot-pink"
          >
            React Native
          </Link>{" "}
          development services.
        </p>
      </div>
    </section>
  );
}

/* 5. Industries ---------------------------------------------------------- */
export function IndustriesGrid() {
  const industries = pagesIn("industries");
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-cream py-24"
    >
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker>Industries</Kicker>
          <h2
            id="industries-heading"
            className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl"
          >
            Industry expertise built into the scope
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            Healthcare, fintech, e-commerce and logistics apps succeed or fail
            on the systems and rules behind them. We plan around those first.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((page) => {
            const rel = `/assets/industries/${page.slug}.webp`;
            const image = fs.existsSync(path.join(process.cwd(), "public", rel))
              ? rel
              : undefined;
            return (
              <li key={page.slug}>
                <Link
                  href={pagePath(page)}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
                >
                  <IndustryArt
                    slug={page.slug}
                    label={page.navLabel}
                    image={image}
                    className="aspect-[16/10] w-full"
                  />
                  <span className="flex flex-1 flex-col p-5">
                    <span className="flex items-center justify-between gap-2 font-display text-lg font-bold text-ink">
                      {page.navLabel}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-ink/35 transition-transform group-hover:translate-x-0.5 group-hover:text-pink-strong"
                      />
                    </span>
                    <span className="mt-1.5 text-sm leading-relaxed text-ink/60">
                      {page.navBlurb}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/industries"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-ink hover:text-pink-strong"
        >
          All industries we serve
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}

/* 6. Solutions ----------------------------------------------------------- */
export function SolutionsGrid() {
  const solutions = pagesIn("solutions");
  return (
    <section
      aria-labelledby="solutions-heading"
      className="border-t border-ink/10 bg-white py-24"
    >
      <div className={wrap}>
        <div className="max-w-3xl">
          <Kicker>Solutions</Kicker>
          <h2
            id="solutions-heading"
            className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl"
          >
            Custom app development solutions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            From a startup MVP that tests one idea to an enterprise app rolled
            out through device management, each product type has its own
            first-release shape.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((page) => (
            <li key={page.slug}>
              <Link
                href={pagePath(page)}
                className="group flex h-full flex-col rounded-2xl bg-cream p-7 transition-colors hover:bg-ink hover:text-cream"
              >
                <ServiceIcon href={pagePath(page)} />
                <span className="mt-4 font-display text-xl font-bold">
                  {page.navLabel}
                </span>
                <span className="mt-3 flex-1 text-sm leading-relaxed opacity-70">
                  {page.navBlurb}
                </span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-pink-strong group-hover:text-hot-pink">
                  Learn more<span className="sr-only">: {page.navLabel}</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 10. Why choose ClickMasters ------------------------------------------- */
const reasons = [
  {
    title: "Scope before estimates",
    body: "We list the flows, integrations and assumptions before quoting, so the number you get describes a real first release instead of a guess.",
  },
  {
    title: "The right stack, not a house favorite",
    body: "We build native and cross-platform, so the recommendation follows your product: device features, audience and timeline.",
  },
  {
    title: "Installable builds early",
    body: "A working build on a real phone early in the project proves signing, push and the core flow long before launch week.",
  },
  {
    title: "Release work is part of the plan",
    body: "Store listings, privacy answers, review notes and demo accounts are scheduled with the code, not left for the end.",
  },
  {
    title: "Backend and integrations included",
    body: "APIs, admin tools and connections to payments, CRMs or industry systems are planned with the app, by the same team.",
  },
  {
    title: "Support after launch",
    body: "OS releases, SDK deprecations and store policy changes keep coming. Maintenance plans keep the app current and stable.",
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="bg-cream py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.6fr]`}>
        <div>
          <Kicker>Why ClickMasters</Kicker>
          <h2
            id="why-heading"
            className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl"
          >
            Why US businesses choose ClickMasters
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            A remote-first mobile team that plans honestly, builds in the open
            and stays after launch.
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
      href: "/services/app-maintenance",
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
