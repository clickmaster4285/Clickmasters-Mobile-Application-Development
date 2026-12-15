import fs from "node:fs";
import path from "node:path";
import {
  blurbFor,
  hireSectionLive,
  isLivePath,
  labelFor,
  liveLinks,
  pagePath,
  pagesIn,
  type PageSection,
} from "@/content/pages";
import { serviceCategories } from "@/content/pages/services-overview";
import { techStack } from "@/content/pages/tech-stack";
import { techCategoryHref } from "@/content/pages/technologies-overview";

export type NavLink = {
  href: string;
  label: string;
  blurb?: string;
  /** Real photo, when public/assets/industries/<slug>.webp exists. */
  image?: string;
};
export type NavGroup = {
  id: string;
  label: string;
  /** Plain link (no dropdown). */
  href?: string;
  /**
   * Dropdown whose label is also a link (e.g. Services -> /services); a
   * separate chevron button opens the menu.
   */
  labelHref?: string;
  /** Section index page, shown as "View all ..." */
  hub?: { href: string; label: string };
  links: NavLink[];
  /** Grouped columns (Technologies mega menu). */
  columns?: { heading: string; href?: string; links: NavLink[] }[];
  wide?: boolean;
  /** "industries" = image cards; "columns" = categorized columns. */
  variant?: "list" | "industries" | "columns" | "solutions";
  /** Highlight panel on the left of the menu. */
  feature?: {
    title: string;
    body: string;
    href: string;
    cta: string;
    /** Short verified reassurances (Services menu). */
    points?: string[];
  };
  /**
   * Categorized service links (Services mega menu). The first category's
   * first link is the pillar page and gets the strongest emphasis.
   */
  categories?: {
    id: string;
    label: string;
    /** Category page; the category heading links to it. */
    href?: string;
    links: NavLink[];
  }[];
};

/** Optional real photo for an industry (served from public/). */
function industryImage(href: string) {
  const slug = href.split("/").pop();
  const rel = `/assets/industries/${slug}.webp`;
  return fs.existsSync(path.join(process.cwd(), "public", rel))
    ? rel
    : undefined;
}

function sectionLinks(section: PageSection): NavLink[] {
  return pagesIn(section).map((page) => ({
    href: pagePath(page),
    label: page.navLabel,
    blurb: page.navBlurb,
  }));
}

/** Links to live pages only, with optional label overrides. */
function links(paths: string[], labels: Record<string, string> = {}) {
  return liveLinks(paths).map((href) => ({
    href,
    label: labels[href] ?? labelFor(href),
    blurb: blurbFor(href),
  }));
}

/**
 * Services mega menu: the four categories and 13 services defined for the
 * Services overview page (content/pages/services-overview.ts), with short
 * one-line descriptions that fit the menu.
 */
const serviceMenuBlurbs: Record<string, string> = {
  "/services/mobile-app-development":
    "End-to-end iOS, Android and cross-platform app development",
  "/services/mobile-app-development/ios-app-development":
    "Native iOS applications built for Apple devices",
  "/services/mobile-app-development/android-app-development":
    "Native apps built with modern Android technologies",
  "/services/mobile-app-development/cross-platform-app-development":
    "Multiple platforms from one shared codebase",
  "/services/mobile-app-development/flutter-app-development":
    "Cross-platform apps powered by Flutter and Dart",
  "/services/mobile-app-development/react-native-app-development":
    "iOS and Android applications using React Native",
  "/services/mobile-app-development/custom-app-development":
    "Apps tailored to your business requirements",
  "/services/app-design-engineering/mobile-app-design":
    "Research, wireframes, prototypes and intuitive UX",
  "/services/app-design-engineering/backend-development":
    "Architecture, databases, authentication and APIs",
  "/services/app-design-engineering/api-development":
    "Connect payments, CRMs and third-party platforms",
  "/services/quality-testing/mobile-app-testing":
    "Manual, automated and compatibility testing",
  "/services/app-lifecycle/app-maintenance":
    "Updates, bug fixes and ongoing technical support",
  "/services/app-lifecycle/app-modernization":
    "Upgrade legacy apps to modern architecture",
};

/** Service categories, live pages only; fails loudly if a service is missing. */
function serviceMenu() {
  const categories = serviceCategories
    .map((category) => {
      const live = new Set(liveLinks(category.services.map((l) => l.href)));
      return {
        id: category.id,
        label: category.label,
        href:
          category.href && isLivePath(category.href)
            ? category.href
            : undefined,
        links: category.services
          .filter((l) => live.has(l.href))
          .map((l) => ({
            href: l.href,
            label: l.title,
            blurb: serviceMenuBlurbs[l.href] ?? blurbFor(l.href),
          })),
      };
    })
    .filter((category) => category.links.length);
  const listed = new Set(categories.flatMap((c) => c.links.map((l) => l.href)));
  const missing = sectionLinks("services").filter((l) => !listed.has(l.href));
  if (missing.length) {
    throw new Error(
      `Services menu is missing: ${missing.map((l) => l.href).join(", ")}`,
    );
  }
  return categories;
}

const industryLabels: Record<string, string> = {
  "/industries/healthcare-app-development": "Healthcare",
  "/industries/fintech-app-development": "Fintech",
  "/industries/banking-app-development": "Banking",
  "/industries/ecommerce-app-development": "E-commerce",
  "/industries/education-app-development": "Education",
  "/industries/logistics-app-development": "Logistics",
  "/industries/real-estate-app-development": "Real Estate",
  "/industries/food-delivery-app-development": "Food Delivery",
  "/industries/travel-app-development": "Travel & Hospitality",
  "/industries/social-media-app-development": "Social Media",
  "/industries/fitness-app-development": "Fitness & Wellness",
  "/solutions/on-demand-app-development": "On-Demand Services",
};

/** Solutions mega menu: one-line descriptions, in column order. */
const solutionMenuBlurbs: Record<string, string> = {
  "/solutions/mvp-development": "Ship a focused first release and learn fast.",
  "/solutions/on-demand-app-development":
    "Customer, provider and admin apps for services.",
  "/solutions/marketplace-app-development":
    "Two-sided marketplaces with payments and trust.",
  "/solutions/enterprise-app-development":
    "Secure, managed apps for large organizations.",
  "/industries/ecommerce-app-development":
    "Shopping apps for retail and DTC brands.",
  "/solutions/ai-mobile-app-development":
    "On-device ML and LLM features that hold up.",
  "/solutions/business-app-development":
    "Apps that run field work, operations and sales.",
  "/solutions/saas-app-development":
    "Native mobile clients for your SaaS product.",
  "/solutions/app-modernization":
    "Assess, plan and modernize legacy mobile apps.",
};

/**
 * Header navigation, in the order of the navigation brief. Every link is a
 * live page; items without a page (Case Studies, Our Team, Portfolio,
 * Careers) are left out until real content exists.
 */
export function buildNav(): NavGroup[] {
  const services = serviceMenu();
  const groups: NavGroup[] = [
    {
      id: "services",
      label: "Services",
      labelHref: "/services",
      hub: { href: "/services", label: "All services" },
      links: services.flatMap((category) => category.links),
      categories: services,
      wide: true,
      feature: {
        title: "Mobile App Development, End to End",
        body: "From product strategy and UI/UX to development, testing, launch and ongoing support, explore mobile application services designed around your business goals.",
        href: "/services",
        cta: "Explore All Services",
        points: ["NDA before you share details", "Reply within 24 hours"],
      },
    },
    {
      id: "solutions",
      label: "Solutions",
      labelHref: "/solutions",
      hub: { href: "/solutions", label: "All Solutions" },
      // Column order (3 per column): the panel fills columns top to bottom.
      // Existing routes are kept where the brief proposed different slugs
      // (mvp-development, business-app-development, ai-mobile-app-development;
      // e-commerce lives under industries).
      links: links(Object.keys(solutionMenuBlurbs), {
        "/solutions/mvp-development": "Startup MVP Development",
        "/solutions/business-app-development": "Custom Business Applications",
        "/industries/ecommerce-app-development": "E-commerce App Development",
        "/solutions/ai-mobile-app-development":
          "AI-Powered Mobile Applications",
        "/solutions/app-modernization": "App Modernization Solutions",
      }).map((link) => ({ ...link, blurb: solutionMenuBlurbs[link.href] })),
      variant: "solutions",
      wide: true,
      feature: {
        title: "Have an Idea to Validate?",
        body: "Ship a focused MVP to real users, then grow it with evidence instead of guesses.",
        href: "/solutions/mvp-development",
        cta: "Startup MVP Development",
      },
    },
    {
      id: "industries",
      label: "Industries",
      labelHref: "/industries",
      hub: { href: "/industries", label: "All industries" },
      links: links(
        [
          ...pagesIn("industries").map(pagePath),
          "/solutions/on-demand-app-development",
        ],
        industryLabels,
      ).map((link) => ({ ...link, image: industryImage(link.href) })),
      variant: "industries",
      wide: true,
    },
    {
      id: "technologies",
      label: "Technologies",
      labelHref: "/technologies",
      hub: { href: "/technologies", label: "Our technology stack" },
      links: [],
      columns: techStack.map((category) => ({
        heading: category.label,
        href: techCategoryHref(category.id),
        links: category.items.map((item) => ({
          href: item.href,
          label: item.name,
        })),
      })),
      variant: "columns",
      wide: true,
    },
  ];

  if (hireSectionLive) {
    groups.push({
      id: "hire",
      label: "Hire Developers",
      hub: { href: "/hire-developers", label: "All hiring options" },
      links: links(pagesIn("hire-developers").map(pagePath), {
        "/hire-developers/dedicated-development-team":
          "Hire Dedicated Development Teams",
      }),
      feature: {
        title: "Extend your team",
        body: "Add mobile engineers who work in your repos, tools and rituals.",
        href: "/hire-developers",
        cta: "See hiring options",
      },
    });
  }

  groups.push(
    {
      id: "resources",
      label: "Resources",
      hub: { href: "/resources", label: "All resources" },
      links: links(
        [
          "/blog",
          "/cost-pricing",
          "/resources/app-development-process",
          "/resources/ios-vs-android",
          "/resources/flutter-vs-react-native",
          "/resources/mobile-app-trends",
          "/resources/faqs",
          "/resources",
        ],
        {
          "/blog": "Blog",
          "/cost-pricing": "Mobile App Development Cost",
          "/resources/app-development-process": "App Development Process",
          "/resources/ios-vs-android": "iOS vs Android",
          "/resources/flutter-vs-react-native": "Flutter vs React Native",
          "/resources/mobile-app-trends": "Mobile App Development Trends",
          "/resources/faqs": "Frequently Asked Questions",
          "/resources": "Guides & Insights",
        },
      ),
      feature: {
        title: "What will my app cost?",
        body: "See which scope decisions move the budget before you ask for a quote.",
        href: "/cost-pricing",
        cta: "Read the cost guide",
      },
    },
    {
      id: "company",
      label: "Company",
      links: links(
        ["/about", "/resources/app-development-process", "/contact"],
        {
          "/about": "About Us",
          "/resources/app-development-process": "Our Process",
          "/contact": "Contact Us",
        },
      ).map((link) => ({
        ...link,
        blurb:
          link.href === "/about"
            ? "Who we are and how we work"
            : link.href === "/contact"
              ? "Start a project conversation"
              : "Discovery to launch, step by step",
      })),
    },
  );

  return groups;
}
