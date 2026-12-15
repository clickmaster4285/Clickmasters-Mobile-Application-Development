import { offeredHireModels } from "@/lib/site";
import { getGuide } from "@/content/guides";
import { hirePages } from "./hire";
import { industriesA } from "./industries-a";
import { industriesB } from "./industries-b";
import { plannedPages, validPaths } from "./paths";
import { resourcePages } from "./resources";
import { serviceCategoryPages } from "./service-category-pages";
import { servicesCore } from "./services-core";
import { servicesEngineering } from "./services-engineering";
import { solutionPages } from "./solutions";
import { technologyPages } from "./technologies";
import type { LandingPage, PageSection, ResourcePage } from "./types";

export type { LandingPage, ResourcePage, PageSection } from "./types";

export type AnyPage = LandingPage | ResourcePage;

export const sections: Record<
  PageSection,
  { path: string; label: string; heading: string; blurb: string }
> = {
  services: {
    path: "/services",
    label: "Services",
    heading: "Mobile app development services",
    blurb:
      "Native iOS and Android, cross-platform Flutter and React Native, design, backend, QA and long-term support.",
  },
  solutions: {
    path: "/solutions",
    label: "Solutions",
    heading: "Mobile app solutions",
    blurb:
      "MVPs, enterprise apps, marketplaces, on-demand platforms, SaaS clients and AI features, scoped to the business problem.",
  },
  industries: {
    path: "/industries",
    label: "Industries",
    heading: "Industries we build mobile apps for",
    blurb:
      "Apps shaped by each industry's systems, rules and users, from healthcare and fintech to logistics and real estate.",
  },
  technologies: {
    path: "/technologies",
    label: "Technologies",
    heading: "Mobile app development technologies",
    blurb:
      "The languages, frameworks, cloud services and databases we use to build and run mobile products.",
  },
  "hire-developers": {
    path: "/hire-developers",
    label: "Hire Developers",
    heading: "Hire app developers",
    blurb:
      "Add iOS, Android, Flutter or React Native engineers to your roadmap, individually or as a dedicated team.",
  },
  resources: {
    path: "/resources",
    label: "Resources",
    heading: "Mobile app development resources",
    blurb:
      "Cost, process, platform comparisons, trends and answers to the questions buyers ask before a build.",
  },
};

const allLanding: LandingPage[] = [
  ...servicesCore,
  ...servicesEngineering,
  ...solutionPages,
  ...industriesA,
  ...industriesB,
  ...technologyPages,
  ...hirePages,
];

export function pagePath(page: {
  section: string;
  slug: string;
  parentSlug?: string;
}) {
  const parent = page.parentSlug ? `${page.parentSlug}/` : "";
  return `/${page.section}/${parent}${page.slug}`;
}

/** Published = routed, linked, and listed in the sitemap. */
function isPublished(page: AnyPage) {
  if (page.section === "hire-developers") {
    return offeredHireModels.includes(page.slug);
  }
  return true;
}

export const landingPages = allLanding.filter(isPublished);
export const publishedResources = resourcePages.filter(isPublished);
export const hireSectionLive = hirePages.some(isPublished);

export function pagesIn(section: PageSection): AnyPage[] {
  if (section === "resources") return publishedResources;
  return landingPages.filter((page) => page.section === section);
}

const byPath = new Map<string, AnyPage>(
  [...landingPages, ...publishedResources].map((page) => [
    pagePath(page),
    page,
  ]),
);

export function getPage(section: PageSection, slug: string) {
  return byPath.get(`/${section}/${slug}`);
}

/** Page at a full path, including nested child pages. */
export function getPageByPath(path: string) {
  return byPath.get(path);
}

const hubPaths = new Set(Object.values(sections).map((s) => s.path));

/**
 * Static long-form routes that are neither section hubs nor landing pages:
 * the Programming Languages pillar and its seven language pages, and the
 * Mobile Frameworks, Frontend Technologies, Backend Technologies, Cloud & Infrastructure and Databases pillars.
 */
const PROGRAMMING_LANGUAGES = "/technologies/programming-languages";
const codeLongformPaths = new Set([
  "/technologies/mobile-frameworks",
  "/technologies/frontend-technologies",
  "/technologies/backend-technologies",
  "/technologies/cloud-infrastructure",
  "/technologies/databases",
  PROGRAMMING_LANGUAGES,
  ...[
    "swift",
    "kotlin",
    "java",
    "dart",
    "javascript",
    "typescript",
    "python",
  ].map((slug) => `${PROGRAMMING_LANGUAGES}/${slug}`),
]);

/**
 * True when `path` is a live page: a code page, a published landing or
 * resource page, a section hub, or a kept guide. Unpublished hire pages
 * are not live, so links to them are dropped instead of 404ing.
 */
export function isLivePath(path: string) {
  if (path === "/hire-developers") return hireSectionLive;
  if (path.startsWith("/hire-developers/")) return byPath.has(path);
  return (
    byPath.has(path) ||
    hubPaths.has(path) ||
    codeLongformPaths.has(path) ||
    serviceCategoryPages.some((page) => page.path === path) ||
    Boolean(getGuide(path)) ||
    ["/", "/about", "/contact", "/blog", "/privacy", "/terms"].includes(path)
  );
}

/** Title for any internal path, for link lists. */
export function labelFor(path: string): string {
  const page = byPath.get(path);
  if (page) return page.navLabel;
  const guide = getGuide(path);
  if (guide) return guide.h1;
  const hub = Object.values(sections).find((s) => s.path === path);
  if (hub) return hub.heading;
  return path;
}

export function blurbFor(path: string): string | undefined {
  const page = byPath.get(path);
  if (page) return page.navBlurb;
  return getGuide(path)?.description;
}

/** Live internal links only (drops unpublished hire pages). */
export function liveLinks(paths: string[]) {
  return [...new Set(paths)].filter(isLivePath);
}

// ---------------------------------------------------------------------------
// Content checks. They run when this module loads, so `next build` fails on
// a broken internal link, a duplicate primary keyword, or a keyword that
// does not match the keyword map in ./paths.ts.
// ---------------------------------------------------------------------------
function checkContent() {
  const problems: string[] = [];
  const keywordOwner = new Map<string, string>();
  const plannedKeyword = new Map(
    plannedPages.map((p) => [p.path, p.primaryKeyword.toLowerCase()]),
  );
  const all: AnyPage[] = [...allLanding, ...resourcePages];
  const seen = new Set<string>();

  for (const page of all) {
    const path = pagePath(page);
    if (seen.has(path)) problems.push(`${path}: duplicate page`);
    seen.add(path);
    if (!validPaths.has(path)) problems.push(`${path}: not in paths.ts`);

    const keyword = page.primaryKeyword.toLowerCase();
    if (plannedKeyword.get(path) !== keyword) {
      problems.push(
        `${path}: primaryKeyword "${page.primaryKeyword}" != keyword map "${plannedKeyword.get(path)}"`,
      );
    }
    const owner = keywordOwner.get(keyword);
    if (owner) problems.push(`${path}: keyword "${keyword}" also on ${owner}`);
    keywordOwner.set(keyword, path);

    const links = [
      ...page.related,
      ...page.guides,
      ...("useCases" in page && page.useCases
        ? page.useCases.items.flatMap((i) => (i.href ? [i.href] : []))
        : []),
    ];
    for (const link of links) {
      if (!validPaths.has(link)) problems.push(`${path}: bad link ${link}`);
      if (link === path) problems.push(`${path}: links to itself`);
    }
    if (page.title.length > 65) {
      problems.push(`${path}: title is ${page.title.length} chars`);
    }
    if (page.description.length > 160) {
      problems.push(`${path}: description is ${page.description.length} chars`);
    }
  }
  if (problems.length) {
    throw new Error(`content/pages problems:\n- ${problems.join("\n- ")}`);
  }
}

checkContent();
