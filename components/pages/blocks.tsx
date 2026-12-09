import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { blurbFor, labelFor, liveLinks } from "@/content/pages";

/** Shared building blocks for landing, resource and hub pages. */

export function SectionHeading({
  id,
  kicker,
  children,
  intro,
  tone = "light",
}: {
  id?: string;
  kicker?: string;
  children: React.ReactNode;
  intro?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="max-w-3xl">
      {kicker ? (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            tone === "dark" ? "text-hot-pink" : "text-pink-strong"
          }`}
        >
          {kicker}
        </p>
      ) : null}
      <h2
        id={id}
        className={`mt-2 font-display font-extrabold text-3xl md:text-4xl leading-tight tracking-tight ${
          tone === "dark" ? "text-cream" : "text-ink"
        }`}
      >
        {children}
      </h2>
      {intro ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            tone === "dark" ? "text-cream/70" : "text-ink/70"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

/** Cards linking to internal pages; unpublished targets are dropped. */
export function LinkCards({
  paths,
  columns = 3,
}: {
  paths: string[];
  columns?: 2 | 3;
}) {
  const live = liveLinks(paths);
  if (live.length === 0) return null;
  return (
    <ul
      className={`mt-8 grid gap-4 sm:grid-cols-2 ${
        columns === 3 ? "lg:grid-cols-3" : ""
      }`}
    >
      {live.map((path) => {
        const blurb = blurbFor(path);
        return (
          <li key={path}>
            <Link
              href={path}
              className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition-colors hover:border-pink-strong/60"
            >
              <span className="flex items-start justify-between gap-3 font-display text-lg font-bold text-ink">
                {labelFor(path)}
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-ink/40 transition-colors group-hover:text-pink-strong"
                />
              </span>
              {blurb ? (
                <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/65">
                  {blurb}
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function CtaBand({
  heading,
  body,
  primaryLabel = "Get a free consultation",
}: {
  heading: string;
  body: string;
  primaryLabel?: string;
}) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="rounded-[2rem] bg-ink px-8 py-12 text-cream md:px-14 md:py-16"
    >
      <div className="max-w-3xl">
        <h2
          id="cta-heading"
          className="font-display text-3xl font-extrabold leading-tight md:text-4xl"
        >
          {heading}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-cream/70">{body}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-pink-strong px-7 py-4 font-semibold text-white transition-colors hover:bg-hot-pink"
          >
            {primaryLabel}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/resources/app-development-process"
            className="inline-flex items-center rounded-full border border-cream/25 px-7 py-4 font-semibold text-cream transition-colors hover:border-cream"
          >
            See how we work
          </Link>
        </div>
      </div>
    </section>
  );
}
