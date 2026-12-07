import { getChildren, getHubs } from "@/content/guides";
import { site } from "@/lib/site";

// /llms.txt (https://llmstxt.org): a plain-markdown map of the site for AI
// assistants. Generated from the guide data so it stays in sync with pages.
export const revalidate = 3600;

export function GET() {
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${site.url}${path})${note ? `: ${note}` : ""}`;

  const sections = getHubs().map((hub) =>
    [
      `## ${hub.h1}`,
      "",
      link(hub.h1, hub.path, hub.description),
      ...getChildren(hub.path).map((g) => link(g.h1, g.path, g.description)),
    ].join("\n"),
  );

  const body = [
    `# ${site.name}`,
    "",
    "> ClickMasters is a remote-first mobile app development company serving clients in the United States and worldwide. It designs and builds custom iOS and Android apps, native with Swift and Kotlin or cross-platform with Flutter and React Native, from strategy and UX through App Store and Google Play launch. The guides below are planning information, not quotes or case studies.",
    "",
    `Contact: ${site.email} · ${site.phoneDisplay}`,
    "",
    "## Company",
    "",
    link("Home", "/", "Mobile app development company overview and FAQ"),
    link("Services", "/services", "Index of mobile app development guides"),
    link(
      "Solutions",
      "/solutions",
      "Industry app briefs: healthcare, banking, grocery and local delivery",
    ),
    link("About", "/about", "Who ClickMasters is and how to read this site"),
    link("Contact", "/contact", "How to request a scoped estimate"),
    "",
    ...sections.flatMap((s) => [s, ""]),
    "## Industry apps",
    "",
    ...getChildren("/solutions").map((g) => link(g.h1, g.path, g.description)),
    "",
    "## Optional",
    "",
    link("Privacy policy", "/privacy-policy"),
    link("Terms of use", "/terms"),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
