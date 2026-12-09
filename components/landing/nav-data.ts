import fs from "node:fs";
import path from "node:path";
import {
  blurbFor,
  hireSectionLive,
  labelFor,
  liveLinks,
  pagePath,
  pagesIn,
  type PageSection,
} from "@/content/pages";
import { techStack } from "@/content/pages/tech-stack";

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
  /** Section index page, shown as "View all ..." */
  hub?: { href: string; label: string };
  links: NavLink[];
  /** Grouped columns (Technologies mega menu). */
  columns?: { heading: string; links: NavLink[] }[];
  wide?: boolean;
  /** "industries" = image cards; "columns" = categorized columns. */
  variant?: "list" | "industries" | "columns";
  /** Highlight panel on the left of the menu. */
  feature?: { title: string; body: string; href: string; cta: string };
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

// Menu labels that differ from the page's own navLabel.
const serviceLabels: Record<string, string> = {
  "/services/cross-platform-app-development": "Cross-Platform App Development",
  "/services/mobile-app-design": "Mobile App UI/UX Design",
  "/services/api-development": "API Development & Integration",
  "/services/mobile-app-testing": "Mobile App Testing & QA",
  "/services/app-maintenance": "App Maintenance & Support",
};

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

/**
 * Header navigation, in the order of the navigation brief. Every link is a
 * live page; items without a page (Case Studies, Our Team, Portfolio,
 * Careers) are left out until real content exists.
 */
export function buildNav(): NavGroup[] {
  const groups: NavGroup[] = [
    {
      id: "services",
      label: "Services",
      hub: { href: "/services", label: "All services" },
      links: sectionLinks("services").map((link) => ({
        ...link,
        label: serviceLabels[link.href] ?? link.label,
      })),
      wide: true,
      feature: {
        title: "Mobile app development, end to end",
        body: "Strategy, UX, native or cross-platform build, backend, QA, launch and support from one team.",
        href: "/services/mobile-app-development",
        cta: "Explore our services",
      },
    },
    {
      id: "solutions",
      label: "Solutions",
      hub: { href: "/solutions", label: "All solutions" },
      links: links(
        [
          "/solutions/mvp-development",
          "/solutions/enterprise-app-development",
          "/solutions/business-app-development",
          "/solutions/on-demand-app-development",
          "/industries/ecommerce-app-development",
          "/solutions/saas-app-development",
          "/solutions/marketplace-app-development",
          "/solutions/ai-mobile-app-development",
          "/services/app-modernization",
        ],
        {
          "/solutions/mvp-development": "Startup MVP Development",
          "/solutions/business-app-development": "Custom Business Applications",
          "/industries/ecommerce-app-development": "E-commerce App Development",
          "/solutions/ai-mobile-app-development":
            "AI-Powered Mobile Applications",
          "/services/app-modernization": "App Modernization Solutions",
        },
      ),
      wide: true,
      feature: {
        title: "Have an idea to validate?",
        body: "Ship a focused MVP to real users, then grow it with evidence instead of guesses.",
        href: "/solutions/mvp-development",
        cta: "Startup MVP development",
      },
    },
    {
      id: "industries",
      label: "Industries",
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
      hub: { href: "/technologies", label: "Our technology stack" },
      links: [],
      columns: techStack.map((category) => ({
        heading: category.label,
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
