import Link from "next/link";
import { BreadcrumbJsonLd, type Crumb } from "@/components/seo/StructuredData";

/**
 * Visible breadcrumb trail plus matching BreadcrumbList schema. `trail`
 * excludes Home; the last crumb is the current page (not linked).
 */
export function Breadcrumbs({
  trail,
  tone = "dark",
}: {
  trail: Crumb[];
  tone?: "dark" | "light";
}) {
  const muted = tone === "dark" ? "text-cream/60" : "text-ink/60";
  const current = tone === "dark" ? "text-cream" : "text-ink";
  const hover = "hover:text-hot-pink";
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-sm ${muted}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li>
            <Link href="/" className={hover}>
              Home
            </Link>
          </li>
          {trail.map((crumb, index) => {
            const last = index === trail.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {last ? (
                  <span aria-current="page" className={current}>
                    {crumb.name}
                  </span>
                ) : (
                  <Link href={crumb.path} className={hover}>
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <BreadcrumbJsonLd trail={trail} />
    </>
  );
}
