export const site = {
  name: "ClickMasters",
  url: "https://clickmastersmobiledevelopmentcompany.com",
  email: "sales@clickmastersmobiledevelopmentcompany.com",
  phoneDisplay: "+1 325 202 4074",
  phoneTel: "+13252024074",
  phoneSchema: "+1-325-202-4074",
  whatsapp: "https://wa.me/13252024074",
  whatsappRel: "noopener noreferrer nofollow",
  description:
    "ClickMasters builds iOS, Android, Flutter, and React Native apps and publishes practical guides on cost, store listings, and industry apps.",
};

type PostalAddress = {
  streetAddress: string;
  addressLocality: string;
  addressRegion?: string;
  postalCode?: string;
  /** ISO 3166-1 alpha-2, e.g. "US". */
  addressCountry: string;
};

/**
 * Company facts for the About page and the Organization schema (audit
 * CMD-07 / PF-02). Fill a field only with a verified fact from the owner;
 * empty fields are not rendered or emitted. Nothing below is set yet
 * except what the site already states.
 */
export const company: {
  /** Stated on the contact page and in the homepage copy. */
  workingModel: string;
  founder?: { name: string; role?: string; url?: string };
  foundingYear?: number;
  office?: PostalAddress;
  /** e.g. "12 engineers and designers"; only a real, current figure. */
  team?: string;
  /** Official profiles the company owns (LinkedIn, Clutch, GitHub...). */
  sameAs: string[];
} = {
  workingModel:
    "Remote-first, working with clients in the United States and worldwide",
  sameAs: [],
};

/**
 * Hire Developers pages (/hire-developers/*). Content exists for every
 * model, but a page is published (routed, linked, in the sitemap) only when
 * its slug is listed here, after the owner confirms the company genuinely
 * offers that engagement model. Empty list: the whole section is hidden.
 *
 * Slugs: mobile-app-developers, ios-developers, android-developers,
 * flutter-developers, react-native-developers, dedicated-development-team,
 * staff-augmentation.
 */
// Enabled 2026-12-09: the owner's navigation brief lists every model below.
export const offeredHireModels: string[] = [
  "mobile-app-developers",
  "ios-developers",
  "android-developers",
  "flutter-developers",
  "react-native-developers",
  "dedicated-development-team",
  "staff-augmentation",
];

/** Default share image (public/og-image.png, 1200x630) for every page. */
export const defaultOgImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "ClickMasters, mobile app development company for iOS, Android, Flutter and React Native apps",
};

export function capDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = cut.slice(0, lastSpace > 80 ? lastSpace : max - 1).trim();
  return `${base}.`;
}
