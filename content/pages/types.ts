import type { FaqItem } from "@/components/seo/StructuredData";

/**
 * Commercial landing pages (services, solutions, industries, hire
 * developers) and resource pages. Every page lives at /<section>/<slug>.
 *
 * Content rules:
 * - No invented clients, testimonials, statistics, awards, offices or prices.
 * - Each page has one primary keyword; no two pages share one.
 * - Internal links (`related`, `guides`, `href`) must be real paths listed in
 *   content/pages/paths.ts. checkContent() in ./index.ts enforces this and
 *   the keyword rules, so `next build` fails on a violation.
 */
export type PageSection =
  | "services"
  | "solutions"
  | "industries"
  | "technologies"
  | "hire-developers"
  | "resources";

export type Item = { title: string; body: string };

export type LandingPage = {
  section: Exclude<PageSection, "resources">;
  slug: string;
  /**
   * Slug of a parent page in the same section. The URL becomes
   * /<section>/<parentSlug>/<slug>, e.g. the development services under the
   * /services/mobile-app-development pillar.
   */
  parentSlug?: string;
  /** Short menu label, e.g. "iOS App Development". */
  navLabel: string;
  /** One-line menu description, <= 60 characters. */
  navBlurb: string;
  /** <title>, <= 60 characters including " | ClickMasters" when present. */
  title: string;
  /** Meta description, 130-155 characters. */
  description: string;
  /** Open Graph title/description when they should differ from title/description. */
  og?: {
    title: string;
    description: string;
    image?: { url: string; width: number; height: number; alt: string };
  };
  h1: string;
  /** Short line above the H1, e.g. "iOS development services". */
  eyebrow: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  /** schema.org Service.serviceType */
  serviceType: string;
  /** 2 paragraphs under the H1. */
  intro: string[];
  overview: { heading: string; paragraphs: string[] };
  problems: { heading: string; items: Item[] };
  features: { heading: string; items: Item[] };
  process: { heading: string; steps: Item[] };
  technologies: {
    heading: string;
    intro?: string;
    groups: { label: string; items: string[] }[];
  };
  useCases?: {
    heading: string;
    items: (Item & { href?: string })[];
  };
  faqs: FaqItem[];
  cta: { heading: string; body: string };
  /** Related landing pages (internal paths). */
  related: string[];
  /** Supporting guides / resources (internal paths). */
  guides: string[];
  /** Old URLs that 301 here (informational only; redirects live in data/redirects.json). */
  legacy?: string[];
};

export type ResourceSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { caption: string; columns: string[]; rows: string[][] };
};

export type ResourcePage = {
  section: "resources";
  slug: string;
  navLabel: string;
  navBlurb: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string[];
  sections: ResourceSection[];
  faqs: FaqItem[];
  cta: { heading: string; body: string };
  related: string[];
  guides: string[];
};
