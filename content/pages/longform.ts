import { validPaths } from "./paths";
import type { LandingPage } from "./types";

/**
 * Block-based content for long-form cluster pages (service pages rebuilt
 * from an SEO package). Rendered by components/pages/LongformTemplate.tsx.
 *
 * Any text field may contain inline links written as [anchor](/path).
 * checkLongformLinks() runs when a page module loads, so `next build`
 * fails on a link to a page that does not exist.
 *
 * Content rules match content/pages/types.ts: no invented clients, case
 * studies, statistics, awards or prices.
 */

/** The LandingPage fields LongformTemplate reads (hub pages pass just these). */
export type LongformHead = Pick<
  LandingPage,
  "section" | "navLabel" | "eyebrow" | "h1" | "intro"
>;

export type LabelText = { label?: string; text: string };

export type Photo = {
  /** Path under /public, e.g. /assets/services/ios/hero.webp */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Card = {
  /** Optional anchor id, e.g. for menu links to /technologies#languages. */
  id?: string;
  title: string;
  body: string[];
  bullets?: LabelText[];
  /** Closing line, usually the link to the matching child page. */
  link?: string;
  image?: Photo;
  /** Card destination: makes the image and title clickable and adds a button. */
  href?: string;
  /** Button label when `href` is set. Defaults to "Learn more". */
  hrefLabel?: string;
};

/** A service in the services catalog block (Services overview page). */
export type ServiceEntry = {
  /** Live service page path; its icon comes from the nav icon map. */
  href: string;
  title: string;
  body: string;
};

export type ServiceCategory = {
  id: string;
  label: string;
  /** Page for the whole category (pillar or category page), if one exists. */
  href?: string;
  intro: string;
  services: ServiceEntry[];
};

export type Block =
  | { type: "p"; text: string; lead?: boolean }
  | { type: "list"; items: LabelText[]; columns?: 1 | 2 }
  | { type: "cards"; items: Card[]; columns?: 2 | 3 }
  | { type: "steps"; items: { title: string; body: string; output?: string }[] }
  | {
      type: "table";
      caption: string;
      columns: string[];
      rows: string[][];
    }
  | { type: "image"; photo: Photo; caption?: string }
  /** A hand-drawn SVG diagram registered in LongformTemplate. */
  | { type: "diagram"; name: "native-vs-cross-platform-ios"; caption: string }
  /** Button labels and secondary target default to the page's finalCta. */
  | {
      type: "cta";
      text?: string;
      primaryLabel?: string;
      secondaryLabel?: string;
      secondaryHref?: string;
    }
  /** Categorized service cards; the first service of the first category is featured. */
  | { type: "services"; categories: ServiceCategory[] };

export type LongformSection = {
  id: string;
  kicker: string;
  heading: string;
  tone?: "cream" | "white" | "dark";
  blocks: Block[];
  /** Optional photo shown beside the section's opening blocks on desktop. */
  aside?: Photo;
};

export type LongformFaq = {
  q: string;
  /** May contain [text](/path) links; they are stripped for FAQ schema. */
  a: string;
};

export type LongformPage = {
  /** Route path, e.g. /services/mobile-app-development/ios-app-development */
  path: string;
  /** Last breadcrumb label when it should differ from the nav label. */
  breadcrumbName?: string;
  /** Extra breadcrumb levels between the section hub and the page. */
  parents?: { name: string; path: string }[];
  hero: {
    image?: Photo;
    /** Hero button labels when they should differ from the defaults. */
    cta?: {
      primaryLabel?: string;
      secondaryLabel?: string;
      secondaryHref?: string;
    };
    /** Short line under the intro, beside the CTA (risk reducers). */
    trust: string[];
  };
  sections: LongformSection[];
  faqHeading: string;
  faqs: LongformFaq[];
  finalCta: {
    /** Primary button label. Defaults to "Get a Free Consultation". */
    primaryLabel?: string;
    heading: string;
    body: string;
    points: string[];
    secondaryLabel: string;
    /** Secondary CTA target. Defaults to /contact. */
    secondaryHref?: string;
    image?: Photo;
  };
  schema: {
    name: string;
    serviceType: string;
    description: string;
    /** Representative image path under /public, for Service.image. */
    image?: string;
    /** Parent service(s), for Service.isRelatedTo. */
    parent?: { name: string; path: string } | { name: string; path: string }[];
    /** Pages listed by this page, emitted as an ItemList (hub pages). */
    itemList?: { name: string; path: string }[];
  };
};

export const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Plain text version of a string with [text](/path) links. */
export function stripLinks(text: string) {
  return text.replace(LINK, "$1");
}

export function checkLongformLinks(page: LongformPage) {
  const problems: string[] = [];
  const text = JSON.stringify(page);
  for (const match of text.matchAll(LINK)) {
    const path = match[2].split("#")[0];
    if (!validPaths.has(path)) problems.push(`bad link ${match[2]}`);
    if (path === page.path) problems.push(`links to itself: ${match[1]}`);
  }
  for (const section of page.sections) {
    for (const block of section.blocks) {
      if (block.type === "cta" && block.secondaryHref?.startsWith("/")) {
        if (!validPaths.has(block.secondaryHref.split("#")[0]))
          problems.push(`bad cta ${block.secondaryHref}`);
      }
      if (block.type !== "services") continue;
      for (const category of block.categories) {
        if (category.href && !validPaths.has(category.href)) {
          problems.push(`bad category ${category.href}`);
        }
      }
      for (const service of block.categories.flatMap((c) => c.services)) {
        if (!validPaths.has(service.href))
          problems.push(`bad service ${service.href}`);
      }
    }
  }
  for (const item of page.schema.itemList ?? []) {
    if (!validPaths.has(item.path)) problems.push(`bad item ${item.path}`);
  }
  for (const p of page.parents ?? []) {
    if (!validPaths.has(p.path)) problems.push(`bad breadcrumb ${p.path}`);
  }
  if (problems.length) {
    throw new Error(
      `${page.path} long-form content:\n- ${problems.join("\n- ")}`,
    );
  }
}
