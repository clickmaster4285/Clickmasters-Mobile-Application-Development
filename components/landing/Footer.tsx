import Link from "next/link";
import { CmsFooterColumns } from "@/components/cms/CmsFooterColumns";
import { labelFor, liveLinks } from "@/content/pages";
import { company, site } from "@/lib/site";

// 600px-wide copy of logo_white.webp (displayed at <=263 CSS px).
const logo = "/assets/logo_white_600.webp";

type Column = { heading: string; links: [string, string?][] };

// [path, label override]. Links to pages that are not live are dropped.
const columns: Column[] = [
  {
    heading: "Company",
    links: [
      ["/about", "About Us"],
      ["/resources/app-development-process", "Our Process"],
      ["/contact", "Contact Us"],
    ],
  },
  {
    heading: "Services",
    links: [
      [
        "/services/mobile-app-development/ios-app-development",
        "iOS Development",
      ],
      [
        "/services/mobile-app-development/android-app-development",
        "Android Development",
      ],
      [
        "/services/mobile-app-development/flutter-app-development",
        "Flutter Development",
      ],
      [
        "/services/mobile-app-development/react-native-app-development",
        "React Native Development",
      ],
      [
        "/services/mobile-app-development/custom-app-development",
        "Custom App Development",
      ],
      ["/services", "All Services"],
    ],
  },
  {
    heading: "Solutions",
    links: [
      ["/solutions/mvp-development", "Startup MVP"],
      ["/solutions/enterprise-app-development", "Enterprise Apps"],
      ["/industries/ecommerce-app-development", "E-commerce Apps"],
      ["/solutions/ai-mobile-app-development", "AI Mobile Apps"],
      ["/solutions", "All Solutions"],
    ],
  },
  {
    heading: "Industries",
    links: [
      ["/industries/healthcare-app-development", "Healthcare"],
      ["/industries/fintech-app-development", "Fintech"],
      ["/industries/education-app-development", "Education"],
      ["/industries/logistics-app-development", "Logistics"],
      ["/industries/real-estate-app-development", "Real Estate"],
      ["/industries", "All Industries"],
    ],
  },
  {
    heading: "Resources",
    links: [
      ["/blog", "Blog"],
      ["/resources", "Guides"],
      ["/cost-pricing", "Development Cost"],
      ["/resources/faqs", "FAQs"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink px-6 pt-20 pb-10 text-cream lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_3fr]">
          <div>
            <img
              src={logo}
              alt="ClickMasters"
              width={600}
              height={73}
              loading="lazy"
              className="mb-6 h-7 w-auto"
            />
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              ClickMasters is a{" "}
              <Link
                href="/"
                className="text-cream/85 underline underline-offset-2 hover:text-hot-pink"
              >
                mobile app development company
              </Link>{" "}
              building custom iOS, Android, Flutter and React Native apps for
              startups and businesses. {company.workingModel}.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-cream/70">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all hover:text-hot-pink"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="hover:text-hot-pink"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  rel={site.whatsappRel}
                  className="hover:text-hot-pink"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
            {company.sameAs.length ? (
              <ul aria-label="Social media" className="mt-6 flex gap-4 text-sm">
                {company.sameAs.map((url) => (
                  <li key={url}>
                    <a
                      href={url}
                      rel="noopener noreferrer me"
                      target="_blank"
                      className="text-cream/70 hover:text-hot-pink"
                    >
                      {new URL(url).hostname.replace(/^www\./, "")}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5"
          >
            {columns.map((column) => {
              const live = new Set(liveLinks(column.links.map(([p]) => p)));
              return (
                <div key={column.heading}>
                  <h2 className="mb-4 font-display text-base font-bold text-cream">
                    {column.heading}
                  </h2>
                  <ul className="space-y-2.5 text-sm text-cream/60">
                    {column.links
                      .filter(([path]) => live.has(path))
                      .map(([path, label]) => (
                        <li key={path}>
                          <Link
                            href={path}
                            prefetch={false}
                            className="hover:text-hot-pink"
                          >
                            {label ?? labelFor(path)}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </div>
        <CmsFooterColumns />
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/60">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="/privacy" className="hover:text-hot-pink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-hot-pink">
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
