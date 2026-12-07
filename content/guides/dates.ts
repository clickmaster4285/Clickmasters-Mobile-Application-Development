/**
 * Guide dates for the visible byline and Article schema (audit PF-07).
 * These come from git history, not estimates: the guides entered the repo
 * in commit d9268f7 (2026-11-05). A guide is listed in UPDATED with the
 * date of the last change to its visible title, text or FAQ.
 * When you edit a guide's content, set its date here.
 */
export const GUIDES_PUBLISHED = "2026-11-05";

const UPDATED: Record<string, string> = {
  "/ios-development": "2026-12-07",
  "/ios-development/swift-app-development": "2026-12-07",
  "/android-development": "2026-12-07",
  "/cross-platform-flutter-rn": "2026-12-07",
  "/cost-pricing": "2026-12-07",
  "/cost-pricing/app-build-cost": "2026-12-07",
  "/how-to-build-an-app": "2026-12-07",
  "/industry-healthcare/medical-mobile-app-development": "2026-12-07",
};

export function guideDates(path: string) {
  return {
    published: GUIDES_PUBLISHED,
    updated: UPDATED[path] ?? GUIDES_PUBLISHED,
  };
}

/** "2026-11-05" -> "5 November 2026" (UTC, no locale dependence). */
export function formatGuideDate(iso: string) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
